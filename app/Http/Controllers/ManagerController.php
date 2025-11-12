<?php

namespace App\Http\Controllers;

use App\Helper\Helper;
use App\Models\User;
use App\Models\Server;
use App\Models\Upload;
use App\Models\Ticket;
use App\Models\Message;
use App\Models\Product;
use App\Models\Withdrawal;
use App\Models\Transfer;
use App\Models\Currency;
use App\Models\Group;
use App\Models\Account;
use App\Models\AccountType;
use App\Models\Notes;
use App\Models\Wallet;
use App\Events\UserKYCRejected;
use Spatie\Activitylog\Models\Activity;
use Illuminate\Http\Request;
use Carbon\Carbon;
use Illuminate\Support\Facades\Storage;

class ManagerController extends Controller
{

	static public function editUserStatus(Request $request)
	{
		$request->validate([
			'id'		=> 'required|numeric',
			'status'	=> 'required|string',
		]);

		$user = User::findOrFail($request->id);
		$user->status = $request->status;
		if ( $user->status === 'Verified' ) {
			$user->verified_at = Carbon::now();
		} else if ($user->status === 'Rejected') {
			event( new UserKYCRejected( $user ) );
		}
		$user->save();

		$user = UserController::formatUser($user);

		return response()->json($user, 200);
	}

	public function getUserStats(Request $request)
	{
		$request->validate([
			'id'	=> 'required|numeric',
		]);

		$user = User::find($request->id);

		$response = [];

		$demoGroups = Group::where('type', 'demo')->pluck('id');
		$liveGroups = Group::where('type', 'live')->pluck('id');

		// Accounts
		$total = Account::where('user_id', $user->id)->count();
		$demo = Account::where('user_id', $user->id)->whereIn('group_id', $demoGroups)->count();
		$live = Account::where('user_id', $user->id)->whereIn('group_id', $liveGroups)->count();

		$response['kyc'] = [
			'status'	=>	$user->status,
			'passport'	=>	Upload::where('user_id', $user->id)->where('type', 'passport')->latest()->first(),
			'id_front'	=>	Upload::where('user_id', $user->id)->where('type', 'id_front')->latest()->first(),
			'id_back'	=>	Upload::where('user_id', $user->id)->where('type', 'id_back')->latest()->first(),
			'proofOfAddress' =>	Upload::where('user_id', $user->id)->where('type', 'address')->latest()->first()
		];
		
		$response['accounts'] = [
			'demo'	=> $demo,
			'live'	=> $live,
			'total'	=> $total
		];

		$accounts = Account::where('user_id', $user->id)->whereIn('group_id', $liveGroups)->get();
		$depositAmount = 0;
		$depositTotal = 0;
		foreach( $accounts as $account ) {
			$server = Server::find($account->server_id)->first();
			$balance = Helper::get( $server, 'GetBalanceHistory?login=' . $account->account . '&count=1000')->json();
			$depositAmount += collect($balance)->sum('Profit');
			$depositTotal += count($balance);
		}

		$currency = $user->currencies;

		// Deposits (needs update)
		$response['deposits'] = [
			'total'		=> $depositTotal,
			'amount'	=> $depositAmount,
			'currency'	=> $currency
		];

		// Withdrawals
		$response['withdrawals'] = [
			'total'		=> Withdrawal::where('user_id', $user->id)->count(),
			'amount'	=> Withdrawal::where('user_id', $user->id)->sum('amount'),
			// Needs update
			'currency'	=> $currency
		];

		// Transfers	
		$response['transfers'] = [
			'total' 	=> Transfer::where('user_id', $user->id)->count(),
			'amount'	=> Transfer::where('user_id', $user->id)->sum('amount'),
			// Needs update
			'currency'	=> $currency
		];

		// Bonus
		$response['bonus'] = [
			'total' 	=> $user->bonus_histories->count(),
			'amount'	=> $user->bonus_histories->sum('amount'),
			// Needs update
			'currency'	=> $currency
		];

		// Products
		$response['products'] = [
			'total'	=> $user->products()->count(),
		];

		// Reffered
		$response['referred'] = User::where('referred_by', $user->id)->count();

		// Support
		$response['support'] = [
			'tickets'	=> Ticket::where('user_id', $user->id)->count(),
			'messages'	=> Message::where('user_id', $user->id)->count()
		];


		// Notes
		$response['notes'] = [
			'total'	=> Notes::where('user_id', $user->id)->count(),
			'last'	=> Notes::orderBy('updated_at', 'DESC')->where('user_id', $user->id)->first()
		];

		// Wallets
		$response['wallets'] = [
			'total'	=> Wallet::where('user_id', $user->id)->count()
		];

		// Roles&Permissions
		$response['roles'] = [
			'total'	=> $user->roles->count()
		];

		// Roles&Permissions
		$response['permissions'] = [
			'total'	=> $user->permissions->count()
		];

		$actions = Activity::orderBy('created_at', 'DESC')->where('causer_type', 'App\Models\User')->where('causer_id', $user->id);
		$response['actions'] = $actions->get();

		return response()->json($response, 200);
	}

	public function download ( $id )
	{
		$user = User::find($id);

		$zip = new \ZipArchive();
        $fileName = str_replace(' ', '_', $user->firstname . '_' . $user->lastname . '_Documents.zip');
        if ($zip->open(public_path($fileName), \ZipArchive::CREATE)== TRUE)
        {
            $files = Upload::where('user_id', $id)->get();
            foreach ($files as $key => $value){
                $zip->addFile($value->url, $value->name);
            }
            $zip->close();
        }

        return response()->download(public_path($fileName), $fileName);
	}

	public function deletedAccounts()
	{
		$accounts = Account::onlyTrashed()->get();

		$accs = [];
		
		$grouped = $accounts->mapToGroups(function ($item, $key) {
		    return [ $item['server_id'] => $item['account'] ];
		})->toArray();

		foreach( $grouped as $server => $accounts ) {
			$server = Server::find($server);

			$response = Helper::get( $server, 'GetAccountsList?accounts[]=' . implode('&accounts[]=', $accounts) );
			
			if( !is_array( $response ) ) {
				foreach ($response->json() as $account) {
					$exist = Account::onlyTrashed()->where('account', $account['Id'])->first();
					if( !!$exist ) {
						$acc = AccountController::formatUserAccount($account, $server);
						array_push( $accs, $acc );
					}
				}
			} else {
				if( mb_substr($response['error'], 0, 29 ) == 'TradesMarginGet returns FALSE') {
					$acc = explode("login ", $response['error'])[1];
					$account = Account::where('account', $acc)->firstOrFail();
    				$account->delete();
					Log::info('Account ' . $acc . ' deleted - not found on server');
				} else {
					return response()->json( $response, 404, [], JSON_NUMERIC_CHECK);
				}
			}
		}
		
		return response()->json( $accs, 200, [], JSON_NUMERIC_CHECK);
	}

	public function deletedUsers()
	{
		$users = User::onlyTrashed()->get();
		return response()->json($users, 200);
	}
}

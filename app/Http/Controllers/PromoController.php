<?php

namespace App\Http\Controllers;

use Auth;
use App\Helper\Helper;
use App\Models\Account;
use App\Models\User;
use App\Models\Deposit;
use App\Models\Promo;
use App\Models\PromoHits;
use App\Models\BonusHistory;
use App\Models\Setting;
use App\Models\Server;
use App\Models\Group;
use App\Models\AccountType;
use Illuminate\Http\Request;
use App\Models\MailTemplate;
use App\Mails\InviteMail;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class PromoController extends Controller
{
	public function index()
	{
		$user = Auth::user();

		$promos = $user->promos()->get();

		return response()->json( $promos, 200 );
		
	}

	public function show ( $code ) {

		/*$request->validate([
			'code' => 'required|string',
		]);*/

		$promo = Promo::where('code', $code)->firstOrFail();
		$users = User::where('promo_id', $promo->id)->get();
		$accounts = Account::whereIn('user_id', $users)->get();

		$promo->hits = $promo->hits()->count();
		$promo->users = $users->count();
		if(!$accounts->isEmpty()) {
			$count = self::calculatePercent( $accounts );
			$deposits = Deposit::whereIn('account_id', $accounts)->get();
			$promo->deposits = $deposits !== null ? $deposits->sum('amount') : 0;
			$promo->trades = $count['Trades'] !== null ? $count['Trades'] : 0;
			$promo->sum = $count['TradesSum'] !== null ? $count['TradesSum'] : 0;
			$promo->percent = $count['TradesPercent'] !== null ? $count['TradesSum'] : 0;
		}
		
		return response()->json( $promo, 200 );
	}

	public function getPartnersBonus () {

		$bonus = BonusHistory::all();

		$users = $bonus->map(function ($bonus) {
			return $bonus;
		})->groupBy('user_id');

		$collection = $users->map( function ($user) {
			$acc = User::find($user[0]['user_id']);
			return [
				'user' => $acc->id,
				'name' => $acc->firstname . ' ' . $acc->lastname,
				'accounts' => count($user),
				'amount'   => $user->sum('amount')
			];
		})->values();

		return response()->json( [ 'bonus' => $collection, 'history' => $bonus ], 200 );
	}

	public function calculatePercent( $accounts ) {
		$percent = Setting::where('name', 'Referral percent')->first();

		$payload['Accounts'] = $accounts;
		$payload['Percent'] = $percent->value;

		$server = Server::find($accounts[0]->server_id);

		$result = Helper::post( $server, 'CalculateAccountsPercent', $payload );

		return $result;

	}
	// Entry bonus
	public static function register($code, $user) {
		$code = Promo::where('code', $code)->first();
		if($code == null) return null;
		$partner = User::find($code->user_id);
		$bonus = Setting::where('name', 'Entry bonus')->first();
		$roles = $partner->roles()->get();

		$trader = $roles->contains(function ($value) {
		    return $value->slug == 'trader';
		});

		if($trader) {
			// Bonus for trader 10$
			$traderBonus = new BonusHistory;
			$traderBonus->user_id = $partner->id;
			$traderBonus->promo_id = $code->id;
			$traderBonus->referral_id = $user->id;
			$traderBonus->amount = $bonus->value;
			$traderBonus->comment =  'Entry bonus for ' . $user->firstname . ' ' . $user->lastname . ' <' . $user->email . '> registration.';
			$traderBonus->save();

			$demoType = AccountType::firstWhere('name', 'Demo');

			$liveAccounts = $partner->accounts->filter( function ( $value, $key ) use ( $demoType ) {
				return $value->type_id !== $demoType->id;
			});

		/*	if ( count($liveAccounts) > 0 ) {
				$bonusAccount = $liveAccounts->first();
				$server = Server::find($bonusAccount->server_id);
				$payload['Login'] = $bonusAccount->account;
				$payload['Amount'] = $bonus->value;
				$payload['Comment'] = 'Entry bonus: ' . $user->email;

				$result = Helper::post( $server, 'Credit', $payload );
			} else {	*/
				// Partner virtual balance
			$partner->bonus += $bonus->value;
			$partner->save();
			

		} else {
			$history = new BonusHistory;
			$history->user_id = $partner->id;
			$history->promo_id = $code->id;
			$history->referral_id = $user->id;
			$history->amount = $bonus->value;
			$history->comment = 'Bonus for ' . $user->firstname . ' ' . $user->lastname . ' <' . $user->email . '> registration.';
			$history->save();

			// Partner virtual balance
			$partner->bonus += $bonus->value;
			$partner->save();
		}

		// Bonus for new user 10$
		$inviteBonus = new BonusHistory;
		$inviteBonus->user_id = $user->id;
		$inviteBonus->promo_id = $code->id;
		$inviteBonus->amount = $bonus->value;
		$inviteBonus->comment = 'Entry bonus for registration.';
		$inviteBonus->save();

		$user->bonus += $bonus->value;

		return $code;
	}

	public static function creditAccount($account, $amount) {

	}

	public function registerPromo(Request $request) {
		$request->validate([
			'code' => 'string|nullable',
		]);

		$promo = Promo::where('code', $request->code)->first();
		if($promo) return response()->json( $promo, 200 );
	}

	public function check(Request $request)
	{
		$request->validate([
			'code' => 'required|string',
		]);

		$promo = Promo::where('code', $request->code)->first();

		if ( $promo === null ) {
			return response()->json( [ 'message' => 'Promo doesnt exist' ], 404);
		} else {
			return response()->json( [ 'message' => 'Promo exists' ], 200);
		}
	}

	public function hit()
	{	
		$promo = Promo::where('code', $_GET['code'])->first();

		if( $promo === null ) return redirect('/register?code=' . $_GET['code'] );

		if( !!isset($_SERVER['HTTP_REFERER']) ) {
			$ref = $_SERVER['HTTP_REFERER'];
		} else {
			$ref = null;
		}

		$unique = PromoHits::where('ip', $_SERVER['REMOTE_ADDR'])->first();

		if($unique === null) {
			$hit = new PromoHits;
			$hit->ref  = $ref;
			$hit->ip   = $_SERVER['REMOTE_ADDR'];
			$hit->code = $promo->id;
			$hit->save();
		} else {
			if( $ref !== null ) $unique->ref = $ref;
			$unique->hits++;
			$unique->save();
		}

		return redirect('/register?code=' . $promo->code );
	}

	public function store(Request $request)
	{

		$request->validate([
			'name' => 'required|string',
			'code' => 'required|string',
			'country' => 'string',
			'currency' => 'numeric',
		]);

		if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

		$new = new Promo();
		$new->name = $request->name;
		$new->code = $request->code;
		$new->country = $request->country;
		$new->currency = $request->currency;
		$new->user()->associate( $user );
		$new->save();

		return response()->json( [ 'message' => 'Promocode successfully created' ], 200);
	}

	public function sendInvites(Request $request)
	{
		$request->validate([
			'emails' => 'required|string',
		]);

		$user = Auth::user();

		$emails = explode(',', $request->emails );

		foreach ($emails as $email) {
			$name = 'Refer a friend';
			$mailable = MailTemplate::where('name', $name)->first();
			if( $mailable->enabled ) {
				Mail::to(trim($email))
					->bcc(env('MAIL_BCC'))
					->send(new InviteMail($user));
			}
		}
		$message = 'Invitation';
		if(count($emails) > 1) $message .= 's';
		$message .= ' has been sent';

		return response()->json( [ 'message' => $message ], 200);
	}
}

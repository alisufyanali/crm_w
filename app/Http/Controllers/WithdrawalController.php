<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\User;
use App\Models\Setting;
use App\Models\Server;
use App\Models\Currency;
use App\Models\Wallet;
use App\Models\Withdrawal;

use App\Http\Requests\WithdrawalCreateRequest;
use App\Http\Requests\WithdrawalUpdateRequest;

use App\Events\WithdrawalCreated;
use App\Events\WithdrawalApproved;
use App\Events\WithdrawalRejected;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;


class WithdrawalController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $withdrawals = Withdrawal::with([ 'account', 'user', 'wallet'])->get();

        return response()->json($withdrawals, 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(WithdrawalCreateRequest $request)
    {
        $account = Account::where('account', $request->account)->first();
		$user = $account->user;
        $wallet = Wallet::where('user_id', $user->id)->find($request->wallet);

        $server = Server::findOrFail($account->server_id);

        $withdrawal = Withdrawal::create([
            'user_id' => $user->id,
            'account_id' => $account->id,
            'wallet_id' => $wallet->id,
            'amount' => $request->amount,
            'status' => 'Pending',
            'comment' => $request->comment
        ]);

		event(new WithdrawalCreated( $withdrawal ));

		$withdrawal->message = 'Withdrawal request created successfully';

		$whitelabel = Setting::where('name', 'PayPro whitelabel id')->firstOrFail()->value;

		$method = 1;
		if( $wallet->currency->code === 'BTC' ) {
			$method = 2;
		} else if( $wallet->currency->code === 'Etherium' ) {
			$method = 3;
		} else if( $wallet->currency->code === 'BRL' ) {
			$method = 4;
		}
		
		$body = [
			'server_id' => $whitelabel,
			'amount'	=> $request->amount,
			//'currency'	=> $wallet->currency->code,
			'account'	=> $request->account,
			'method'	=> $method,
			'wallet'	=> $wallet->address,
		];

		$sendRequest = Http::paypro()->get('method/transactions.withdrawal_add', $body);
		$json = $sendRequest->json();

		return response()->json( $withdrawal, 200, [], JSON_NUMERIC_CHECK);
	}

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id, Request $request)
    {
        $user = User::find($id);
        $withdrawals = Withdrawal::with(['account', 'wallet.currency']);
        if(!$user) {
            $account = Account::where('account', $id)->first();
            $user = $account->user;
            $withdrawals= $withdrawals->where('account_id', $account->id);
        }
        $withdrawals = $withdrawals->where('user_id', $user->id)->get();
        
        return response()->json($withdrawals, 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(WithdrawalUpdateRequest $request, $id)
    {
        $withdrawal = Withdrawal::findOrFail($id);
        $withdrawal->status = $request->status;
        $withdrawal->comment = $request->comment;
        $withdrawal->confirm_amount = $request->confirmed_amount;
        if( $request->status === 'Rejected' ) {
            $withdrawal->rejected_at = Carbon::now();
            $withdrawal->save();
		    event(new WithdrawalRejected( $withdrawal ));
        } else if( $request->status === 'Processed' ) {
            $account = $withdrawal->account;
            $server = $account->server;
            $response = Http::withToken($server->token)->post($server->url . '/ManagerAPI/Deposit', [
                'Login'		=> $account->account,
                'Amount'	=> - $withdrawal->confirm_amount,
                'Comment'	=> 'Withdrawal request from Portal'
            ]);
    
            if($response->getStatusCode() !== 200) {
                return response()->json( [
                    'error'		=> 'no_free_margin',
                    'message'	=> 'Oops! Not enough free margin to complete your transfer.'
                ], 200);
            }

            $withdrawal->processed_at = Carbon::now();
            $withdrawal->save();
		    event(new WithdrawalApproved( $withdrawal ));
            
        }

		$withdrawal->message = 'Withdrawal request successfully ' . $request->status;

        $withdrawal->load(['user', 'wallet']);

		return response()->json( $withdrawal, 200, [], JSON_NUMERIC_CHECK);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $user = auth()->user();
        $withdrawal = Withdrawal::find($id);
        if( $withdrawal->user_id === $user->id ) {

		    event(new WithdrawalRejected( $withdrawal ));
            
            $withdrawal->delete();

            return response()->json( [
                'message'   => 'Withdrawal request deleted successfully',
            ], 200); 
        } else {
            return response()->json( [
                'message'   => 'Withdrawal request can\'t be deleted',
                'error'     => 'Not allowed'
            ], 401 ); 
        }
    }
}

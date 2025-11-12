<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Models\Account;
use App\Models\LeadStatus;
use App\Models\Wallet;
use App\Models\Withdrawal;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;

class PSPController extends Controller
{

	static public function withdrawal(Request $request)
	{
		$request->validate([
			'account'	=> 'required|numeric',
			'amount'	=> 'required|numeric',
			'wallet'	=> 'required',
			'comment'	=> 'nullable|string',
		]);

		$user = auth()->user();
		$whitelabel = Setting::where('name', 'PayPro whitelabel id')->firstOrFail()->value;
		$wallet = Wallet::find($request->wallet);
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

		if(array_key_exists('response', $json) ) {

			$withdrawal = new Withdrawal;
			$withdrawal->id = $json['response']['id'];
			$withdrawal->user_id = $user->id;
			$withdrawal->account_id = Account::where('account', $request->account)->first()->id;
			$withdrawal->wallet_id = $wallet->id;
			$withdrawal->method = $method;
			$withdrawal->amount = $request->amount;
			$withdrawal->currency_id = $wallet->currency->id;
			$withdrawal->comment = $request->comment;
			$withdrawal->status = 'Pending';
			$withdrawal->save();

			return response()->json([
				'message' => $json['response']['success_text'],
				'withdrawal' => $json['response']['id']
			], 200, [], JSON_NUMERIC_CHECK);
		} else {
			return response()->json( [
				'error'		=> $json['error']['error_code'],
				'message'	=> $json['error']['error_msg']
			], 400);
		}
	}

	static public function getAccountWithdrawals(Request $request)
	{
		$server = Setting::where('name', 'PayPro server')->firstOrFail()->value;
		$whitelabel = Setting::where('name', 'PayPro whitelabel id')->firstOrFail()->value;

		$status = Http::get($server . '/api/withdrawalByAccount?id=' . $request->login);

		return $status;
	}

	public function webhook(Request $request)
	{
		$account = Account::where('account', $request->account)->first();
		$user = $account->user;
		$status = LeadStatus::where('name', 'deposited')->first();
		$lead = $user->lead;
		if( $lead ) {
			$lead->status_id = $status->id;
			$lead->save();
		}
	}
}

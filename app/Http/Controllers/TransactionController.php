<?php

namespace App\Http\Controllers;

use Auth;
use Carbon\Carbon;
use App\Models\User;
use App\Models\Account;
use App\Models\Deposit;
use App\Models\Withdrawal;
use App\Models\Server;
use App\Models\Transfer;
use App\Models\Currency;
use App\Events\TransferProcessed;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class TransactionController extends Controller
{
	public function deposits(Request $request)
	{
		$server = Server::findOrFail($request->server);
		$deposits = Deposit::all();

		return response()->json($deposits, 200);
	}


	public function withdrawals(Request $request)
	{
		//$server = Server::findOrFail($request->server);
		$withdrawals = Withdrawal::orderBy('created_at', 'DESC')->get();

		foreach ($withdrawals as $withdrawal) {
			$withdrawal->currency = Currency::findOrFail($withdrawal->currency_id);
		}

		return response()->json($withdrawals, 200);
	}

	public function getAccountWithdrawals(Request $request)
	{
		return response()->json([], 200);
		$withdrawals = PSPController::getAccountWithdrawals($request);
		
		/*$all = Withdrawal::where('account_id', $request->login)->get();
		$withdrawals = [];
		foreach ($all as $withdrawal) {
			$withdrawal['currency'] = Currency::where( 'id', $withdrawal['currency_id'] )->first();
			$withdrawal['updated'] = Carbon::parse($withdrawal['updated_at'])->toDateTimeString();

			array_push($withdrawals, $withdrawal);
		}
		
		// $account = Account::find($request->login)->first();
		// $user = User::find($account->user_id)->first();
		/*$server = Server::findOrFail(1);
		$user = User::find($request->login);
		$url = $server->url . '/ManagerAPI/GetBalanceHistory?login=' . $request->login . '&count=' . $request->count;
		$response = Http::withToken($server->token)->get($url);
		$orders = $response->json();

		$withdrawals = [];

		foreach ($orders as $order) {
			if ( $order['Profit'] < 0 ) {
				$order['CloseTime'] = str_replace('T', ' ', $order['CloseTime']);
				$order['Profit'] = $order['Profit'] * -1;
				$order['Symbol'] = Currency::findOrFail($user->currency)->code;
				array_push($withdrawals, $order);
			}
		}*/

		//$withdrawals = collect($withdrawals)->sortDesc()->values()->all();
		// Log::info($withdrawals);

		return $withdrawals;
	}

	public function transfers()
	{
		$transfers = Transfer::orderBy('created_at', 'DESC')->get();

		foreach ($transfers as $transfer) {
			$transfer->sender_currency = Currency::findOrFail($transfer->sender_currency);
			$transfer->receiver_currency = Currency::findOrFail($transfer->receiver_currency);
		}

		return response()->json($transfers, 200);
	}

	public function getAccountTransfers(Request $request)
	{
		$transfers = Transfer::where('sender_id', $request->login)->orWhere('receiver_id', $request->login)->orderBy('created_at', 'DESC')->get();

		foreach ($transfers as $transfer) {
			$transfer['created'] = Carbon::parse($transfer['created_at'])->toDateTimeString();
		}

		return response()->json($transfers, 200);
	}

	public function transferFunds(Request $request)
	{
		$request->validate([
			'amount' => 'required|numeric',
			'toAccount' => 'required|numeric',
			'fromAccount' => 'required|numeric',
		]);

		if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

		$accFrom = Account::where('account', $request->fromAccount )->firstOrFail();
		$accTo = Account::where('account', $request->toAccount )->firstOrFail();

		$serverFrom = Server::find( $accFrom->server_id );
		$serverTo = Server::find( $accTo->server_id );

		$withdraw = $serverFrom->url . '/ManagerAPI/Deposit';
		$deposit = $serverTo->url . '/ManagerAPI/Deposit';

		// Check if accounts is not on demo server

		//if ( $serverTo->id === 1 || $serverFrom === 1 ) {
		//	return response()->json( [
		//		'error'		=> 'demo_account',
		//		'message'	=> 'Oops! One of accounts identified as demo.'
		//	], 404);
		//}

		// Withdraw fromAccount

		$responseFrom = Http::withToken($serverFrom->token)->post($withdraw, [
			'Login'		=> $request->fromAccount,
			'Amount'	=> -$request->amount,
			'Comment'	=> 'Transfered to account #' . $request->accountTo
		]);

		if($responseFrom->getStatusCode() !== 200) {
			return response()->json( [
				'error'		=> 'no_free_margin',
				'message'	=> 'Oops! Not enough free margin to complete your transfer.'
			], 200);
		}

		// Deposit toAccount

		$responseTo = Http::withToken($serverTo->token)->post($deposit, [
			'Login'		=> $request->toAccount,
			'Amount'	=> $request->amount,
			'Comment'	=> 'Transfered from account #' . $request->accountFrom
		]);

		if ( $responseFrom->successful() && $responseTo->successful() ) {

			$transfer = new Transfer;
			$transfer->user_id = $user->id;
			$transfer->amount = $request->amount;
			$transfer->sender_id = $request->fromAccount;
			$transfer->receiver_id = $request->toAccount;
			$transfer->sender_currency = User::findOrFail($accFrom->user_id)->currency;
			$transfer->receiver_currency = User::findOrFail($accTo->user_id)->currency;
			$transfer->comment = 'Transfer from #' . $request->fromAccount . ' to #' . $request->toAccount;
			$transfer->save();

			event( new TransferProcessed( $transfer ) );

			return response()->json( [
				'message'	=> 'Congrats! Your transfer was completed.'
			], 200);
		}
	}


	public function refillDemoAccount(Request $request) {

		if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

		$account = Account::where('account', $request->id)->firstOrFail();
		$server = $account->server;

		$accUrl = $server->url . '/ManagerAPI/GetAccount?login=' . $request->id;

		$account = Http::withToken($server->token)->get($accUrl)->json();

		if ( $account['Balance'] < 10000 ) {

			$deposit = $server->url . '/ManagerAPI/Deposit';

			$response = Http::withToken($server->token)->post($deposit, [
				'Login'		=> $account['Id'],
				'Amount'	=> 10000 - $account['Balance'],
				'Comment'	=> 'Refill from CRM'
			]);

			return response()->json( [
				'message'	=> 'Your account balance has been successfully refilled'
			], 200);
		} else {
			return response()->json( [
				'error'		=> 'Balance > 10k',
				'message'	=> 'Balance over $10k. No refill required'
			], 400);
		}
	}
}

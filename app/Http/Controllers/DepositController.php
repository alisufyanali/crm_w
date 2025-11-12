<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Models\User;
use App\Models\Account;
use App\Models\Group;
use App\Models\Server;
use App\Models\Currency;
use App\Models\Deposit;

use App\Http\Requests\DepositCreateRequest;
use App\Http\Requests\DepositUpdateRequest;

use App\Events\DepositCreated;
use App\Events\DepositConfirmed;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

use Carbon\Carbon;

class DepositController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index( Request $request )
    {
        $server = Server::find($request->serverID) ?? Server::first();
        $from = Carbon::parse($request->dateFrom) ?? Carbon::now()->subMonth();
        $to = Carbon::parse($request->dateTo) ?? Carbon::now();

        $deposits = Http::withToken($server->token)->get(
            $server->url . '/ManagerAPI/GetFullTradeHistoryByPeriod?from=' . $from . '&to=' . $to
        );

        $accounts = Account::where('server_id', $server->id)->get();

        $allDeposits = collect($deposits->json())->filter( fn ( $deposit ) => $deposit['Command'] === 6 );

        $result = $allDeposits->filter(function ($value) use ($accounts) {
            return $accounts->contains('account', $value['Login']) && $value['Profit'] > 0;
        })->values();

        return response()->json($result, 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(DepositCreateRequest $request)
    {
        $account = Account::where('account', $request->account)->first();
        $currency = Currency::where('code', $request->currency)->first();
        if(!$account) {
            return response()->json('Account doesnt exist', 204);
        }

		$user = $account->user;

        $deposit = new Deposit;
        $deposit->id = $request->id;
        $deposit->user_id = $user->id;
        $deposit->account_id = $account->id;
        $deposit->amount = $request->amount;
        $deposit->method = $request->method;
        $deposit->currency_id = $currency->id;
        $deposit->status = $request->status;
        $deposit->comment = $request->comment;
        $deposit->save();

		event(new DepositCreated( $deposit ));

        return response()->json('Success', 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Deposit  $deposit
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $account = Account::where('account', $id)->first();
        $server = $account->server;

        $deposits = Http::withToken($server->token)->get(
            $server->url . '/ManagerAPI/GetBalanceHistory?login=' . $account->account . '&count=100'
        );
        $result = collect($deposits->json())->filter( fn ( $deposit ) => $deposit['Profit'] > 0 )->values();

		return response()->json($result, 200, [], JSON_NUMERIC_CHECK);
		
    }

    public function showUserDeposits($id)
    {
        $user = User::find($id);

        $accounts = Account::where('user_id', $user->id)->get();

        $allDeposits = [];

        foreach( $accounts as $account ) {
            $server = $account->server;
            $deposits = Http::withToken($server->token)->get(
                $server->url . '/ManagerAPI/GetBalanceHistory?login=' . $account->account . '&count=100'
            );
            $result = $deposits->json();
            $allDeposits = array_merge($allDeposits, $result);
        }

		return response()->json($allDeposits, 200, [], JSON_NUMERIC_CHECK);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Deposit  $deposit
     * @return \Illuminate\Http\Response
     */
    public function update(DepositUpdateRequest $request, $id)
    {
        $deposit = Deposit::findOrFail($id);
        $deposit->status = $request->status;
        $deposit->comment = $request->comment;
        $deposit->save();

		event(new DepositConfirmed( $deposit ));

        return response()->json('Success', 200);

    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Deposit  $deposit
     * @return \Illuminate\Http\Response
     */
    public function destroy(Deposit $deposit)
    {
        //
    }
}

<?php

namespace App\Http\Controllers;

use Auth;
use App\Helper\Helper;
use App\Models\AffiliateAccount;
use App\Models\AffiliateGroup;
use App\Models\Server;
use App\Models\User;
use App\Models\BonusHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AffiliateAccountController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $user = Auth::user();

        if($user->roles[0]->slug == 'admin') {
            $accs = AffiliateAccount::all();

            foreach ($accs as $acc) {
                $user = User::find($acc->user_id);
                $acc->name = $acc->account . ': ' . $user->firstname . ' ' . $user->lastname;
            }
        } else {
            $accs = $user->affiliateAccounts;
        }
        if(!$accs) {
            $accs = 'Test';
        }
        return response()->json($accs, 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $request->validate([
            'account'   => 'required|numeric',
            'server_id' => 'required|numeric',
            'group_id'  => 'required|numeric',
            'password'  => 'required'
        ]);

        $user = Auth::user();

        // Check if account is logging in successfully and retrieve token

        $server = Server::findOrFail($request->server_id);
        $response = Http::post($server->url . '/ManagerAPI/Login', [
            'AccountId' => $request->account,
            'Password'  => $request->password,
        ]);

        if( isset($response['Message'])) {
            return [
                'error'      => $response['Message'],
                'message'   => $response['Message']
            ];
        }

        // Adding new affiliate account to user
        $affiliate = new AffiliateAccount();
        $affiliate->account = $request->account;
        $affiliate->user_id = $user->id;
        $affiliate->affiliate_group_id = $request->group_id;
        $affiliate->server_id = $request->server_id;
        $affiliate->password = $request->password;
        $affiliate->token = $response->json();
        $affiliate->save();

        $group = AffiliateGroup::find($request->group_id);
        if(!!$group) {
            $payload = [
                "Id"                => $group->mtid,
                "AgentAccounts"     => $group->accounts,
            ];

            $response = Helper::post( Server::find(1), 'UpdateMacConfigItem', $payload );
        }


        $accounts = $user->affiliateAccounts;
        $accounts->transform(function ($item, $key) use ($affiliate) {
            if( $item->id == $affiliate->id ) {
                $item->active = true;
            } else {
                $item->active = false;
            }
            return $item;
        });

        $user->push();

        return response()->json([
            'data'      => $affiliate,
            'message'   => 'Affiliate account successfully added'
        ], 200, [], JSON_NUMERIC_CHECK);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\AffiliateAccount  $affiliateAccount
     * @return \Illuminate\Http\Response
     */
    public function show(AffiliateAccount $affiliateAccount)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\AffiliateAccount  $affiliateAccount
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, AffiliateAccount $affiliateAccount)
    {
        $user = Auth::user();

        $server = Server::findOrFail($affiliateAccount->server_id);

        $response = Http::post($server->url . '/ManagerAPI/Login', [
            'AccountId' => $affiliateAccount->account,
            'Password'  => $affiliateAccount->password,
        ]);

        if( isset($response['Message'])) {
            return [
                'error'      => $response['Message'],
                'message'   => $response['Message']
            ];
        }

        $accounts = $user->affiliateAccounts;
        $accounts->transform(function ($item, $key) use ($affiliateAccount, $response) {
            if( $item->id === $affiliateAccount->id) {
                $item->active = true;
                $item->token = $response->json();
            } else {
                $item->active = false;
            }
            return $item;
        });

        $user->push();

        return response()->json($accounts, 200, [], JSON_NUMERIC_CHECK);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\AffiliateAccount  $affiliateAccount
     * @return \Illuminate\Http\Response
     */
    public function destroy(AffiliateAccount $affiliateAccount)
    {
        $product = AffiliateAccount::destroy($affiliateAccount);

        return response()->json( [
            'message'   => 'Affiliate account deleted successfully',
        ], 200); 
    }

    public function getSummary() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        if(!!$account) {

            $group = AffiliateGroup::find($account->affiliate_group_id);

            $depositsCommission = $group->deposits;

            $server = Server::find($account->server_id);

            $bonusHistory = BonusHistory::where('user_id', $user->id)->get();

            $commissions = collect(Helper::managerGet( $account, 'GetAccountSymbolsCommissions' )->json())->sum('Commission');

            $deposits = collect(Helper::managerGet( $account, 'GetAccountsDepositsCommissions' )->json())->sum('Commission');

            $profitloss = collect(Helper::managerGet( $account, 'GetAccountsProfitsCommissions' )->json())->sum('Commission');

            $total = $deposits * $depositsCommission + $commissions + $profitloss;

            $summary = Helper::get( $server, 'GetAccount?login=' . $account->account )->json();
            
            $currency = '$';

            return response()->json([
                'summary'       => [
                    'equity'    => $currency . $summary['Equity'],
                    'balance'   => $currency . $summary['Balance'],
                    'bonus'     => $currency . $user->bonus,
                    'credit'    => $currency . $summary['Credit'],
                    'freeMargin'=> $currency . $summary['FreeMargin']
                ],
                'referrals'     => [
                    'total'     => $user->referrals->count(),
                    'kyc'       => $user->verified->count(),
                    'credited'  => $bonusHistory->count(),
                    'earned'    => $currency . $bonusHistory->sum('amount')
                ],
                'commissions'   => [
                    'deposits'  => $currency . round( $deposits * $depositsCommission, 2 ),
                    'trades'    => $currency . round( $commissions, 2 ),
                    'profitloss'=> $currency . round( $profitloss, 2 ),
                    'total'     => $currency . round( $total, 2 )
                ],
                'conditions'    => [
                    'group'     => $group->name,
                    'trades'    => $group->trades,
                    'deposits'  => $group->deposits,
                    'profitloss'=> $group->profitloss,
                    'newAccount'=> $group->commission
                ]
            ], 200); 
        } else {
            return response()->json([
                'error' => 'No partner account set'
            ], 204);
        }
    }


    public function getManagerAccounts (Request $request)
    {
        $user = Auth::user();
        $account = $user->activeAffiliateAccount->first();
        if($account != null) {
            $response = Helper::managerGet( $account, 'GetAccounts' )->json();
            return response()->json($response, 200);
        } else {
            return response()->json([], 204);
        }

    }

    public function getCommissions() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        $response = Helper::managerGet( $account, 'GetAccountSymbolsCommissions' )->json();

        return response()->json($response, 200); 
    }

    public function getLatestTrades() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        $response = Helper::managerGet( $account, 'GetLatestTrades' )->json();

        return response()->json($response, 200); 
    }

    public function getDepositsCommissions() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        $response = Helper::managerGet( $account, 'GetAccountsDepositsCommissions' )->json();

        $depositCommission = AffiliateGroup::find($account->affiliate_group_id)->deposits;

        $deposits = [];

        foreach( $response as $key => $deposit ) {
            $deposits[$key]['Account'] = $deposit['Account'];
            $deposits[$key]['Commission'] = $deposit['Commission'] * $depositCommission;
        }

        return response()->json($deposits, 200); 
    }

    public function getProfitsCommissions() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        $response = Helper::managerGet( $account, 'GetAccountsProfitsCommissions' )->json();

        return response()->json($response, 200); 
    }

    public function getAccountCommissions() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        $response = Helper::managerGet( $account, 'GetAccountCommissions' )->json();

        return response()->json($response, 200); 
    }

     public function getSymbolsCommissions() {
        $user = Auth::user();

        $account = $user->activeAffiliateAccount->first();

        $response = Helper::managerGet( $account, 'GetSymbolsCommissions' )->json();

        return response()->json($response, 200); 
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\AffiliateAccount;
use App\Models\AffiliateGroup;
use App\Models\Group;
use App\Models\Server;
use App\Models\Currency;
use Illuminate\Http\Request;
use App\Helper\Helper;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;


class AffiliateGroupController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $groups = AffiliateGroup::all();
        
        return response()->json($groups, 200);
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
            'id'            => 'nullable|numeric',
            'name'          => 'string',
            'deposit'       => 'nullable|numeric',
            'commission'    => 'nullable|numeric',
            'volume'        => 'nullable|numeric',
            'trades'        => 'nullable|numeric',
            'deposits'      => 'nullable|numeric',
            'profitloss'    => 'nullable|numeric',
            'accounts'      => 'nullable|array',
            'groups'        => 'nullable|array'
        ]);

        $group = AffiliateGroup::find($request->id);

        $accounts = '';
        $groups = '';

        foreach ($request->accounts as $acc) {
            $accounts .= AffiliateAccount::find($acc)->account . ',';
        }

        foreach ($request->groups as $grp) {
            $groups = Group::find($grp)->name . ',';
        }

        if($group != null) {
            
            $message = 'Affiliate group was updated successfully';

            $payload = [
                "Id"                => $request->mtid,
                "Name"              => $request->name,
                "AgentAccounts"     => $accounts,
                "AgentGroups"       => $groups,
                "AgentCommission"   => $request->trades,
            ];

            $response = Helper::post( Server::find(1), 'UpdateMacConfigItem', $payload );

            $data = $request->only($group->getFillable());
            $group->fill($data)->save();

        } else if ( $request->trades !== null ) {
            $group = new AffiliateGroup();
            $message = 'Affiliate group was created successfully';

            $currencies = Currency::all()->pluck('code')->implode(',');

            $payload = [
                "Name"              => $request->name,
                "AgentCommission"   => $request->trades,   
                "Symbols"           => $currencies,
                "ClientGroups"      => $groups,
                "ClientAccounts"    => "1",
                "AgentAccounts"     => $accounts,
                "AgentGroups"       => "manager",
                "IsByPoints"        => true,
                "IsOnlyToAgentAccounts" => true
            ];

            $response = Helper::post( Server::find(1), 'AddMacConfigItem', $payload );
            $request['mtid'] = $response->json();

            $data = $request->only($group->getFillable());
            $group->fill($data)->save();
        } else {
            $message = "Affiliate group created successfully";
        }

        return response()->json( [
            'item'      => $group,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\AffiliateGroup  $affiliateGroup
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $server = Server::find(1);

        $affiliateGroup = AffiliateGroup::find($id);

        $response = Http::withToken($server->token)->delete($server->url . '/ManagerAPI/DeleteMacConfigItem?itemId=' . $affiliateGroup->mtid);

        $group = AffiliateGroup::destroy($id);

        return response()->json( [
            'message'   => 'Affiliate group deleted successfully',
        ], 200); 
    }
}

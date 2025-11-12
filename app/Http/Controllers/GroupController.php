<?php

namespace App\Http\Controllers;

use App\Helper\Helper;
use App\Models\Group;
use App\Models\Server;
use App\Models\AccountType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class GroupController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $groups = Group::with('currency')->get();

        return response()->json($groups, 200);
    }

    public function types()
    {
        $types = [
            [ 'id' => 'demo', 'name' => 'demo' ],
            [ 'id' => 'live', 'name' => 'live' ]
        ];
        return response()->json($types, 200);
    }

    public function getGroups( Request $request )
    {
        $server = Server::findOrFail( $request->server_id );

        $groups = Helper::get($server, 'GetGroups')->json();
        if( $groups ) {
            return response()->json($groups, 200);
        } else {
            return response()->json( [
                'message'   => $groups,
            ], 204 );
        }
    }

    /**
     * Show the form for creating a new resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function create()
    {
        //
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
            'id'        => 'nullable|numeric',
            'name'      => 'nullable|string',
            'type'      => 'nullable|string',
            'currency_id' => 'nullable|numeric'
        ]);

        if($request->id) {
            $group = Group::findOrFail($request->id);
            $message = 'Group was updated successfully';
        } else {
            $group = new Group();
            $message = 'Group was created successfully';
        }
        $fields = $request->only($group->getFillable());
        $group->fill($fields);
        $group->currency_id = $request->currency;
        $group->save();

        $type = AccountType::where('name', $request->type)->orWhere('name', ucfirst($request->type))->firstOrFail();

        if( !$group->accountTypes->contains($type->id) ) {
            $group->accountTypes()->sync([$type->id]);
        }

        return response()->json( [
            'item'      => $group,
            'message'   => $message
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Group  $group
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Group $group)
    {
        $request->validate([
            'name'      => 'nullable|string',
            'type'      => 'nullable|string',
            'currency_id' => 'nullable|numeric'
        ]);
        
        $group = Group::findOrFail($group->id);

        $fields = $request->only($group->getFillable());
        $group->fill($fields);
        $group->currency_id = $request->currency;
        $group->save();
        $message = 'Group was updated successfully';

        return response()->json( [
            'item'      => $group,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Group  $group
     * @return \Illuminate\Http\Response
     */
    public function destroy($group)
    {
        $group = Group::destroy($group);

        return response()->json( [
            'message'   => 'Group was deleted successfully',
        ], 200);
    }
}

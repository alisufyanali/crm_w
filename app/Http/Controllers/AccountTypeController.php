<?php

namespace App\Http\Controllers;

use App\Models\AccountType;
use App\Models\Server;
use App\Models\Group;
use Illuminate\Http\Request;

class AccountTypeController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $accountTypes = AccountType::all();

        foreach ($accountTypes as $type) {
            $type->server_id = Server::find($type->server_id);
            $type->groups = $type->groups;
        }

        return response()->json($accountTypes, 200, [], JSON_NUMERIC_CHECK);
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
            'name'      => 'required|string',
            'server_id' => 'required|numeric',
            'groups'  => 'required'
        ]);

        $type = new AccountType();
        $type->name = $request->name;
        $type->server_id = $request->server_id;
        $type->save();

        $type->groups()->sync($request->groups);

        $message = 'Account Type was created successfully';

        return response()->json( [
            'item'      => $type,
            'message'   => $message
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\AccountType  $accountType
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, AccountType $accountType)
    {
        $request->validate([
            'id'        => 'nullable|numeric',
            'name'      => 'nullable|string',
            'server_id' => 'nullable|numeric',
            'groups'  => 'nullable'
        ]);

        $type = AccountType::findOrFail($request->id);        
        $type->name = $request->name;
        $type->server_id = $request->server_id;
        $type->save();

        $type->groups()->sync($request->groups);

        $message = 'Account Type was updated successfully';

        return response()->json( [
            'item'      => $type,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\AccountType  $accountType
     * @return \Illuminate\Http\Response
     */
    public function destroy($accountType)
    {
        $type = AccountType::destroy($accountType);

        return response()->json( [
            'message'   => 'Account Type deleted successfully',
        ], 200);
    }
}

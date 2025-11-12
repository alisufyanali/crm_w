<?php

namespace App\Http\Controllers;

use App\Models\Server;
use Illuminate\Http\Request;

class ServerController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $servers = Server::all();

        return response()->json($servers, 200);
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
            'url'       => 'required|string',
            'manager'   => 'required|string',
            'password'  => 'required|string',
        ]);

        $server = new Server();
        $server->name       = $request->name;
        $server->url        = $request->url;
        $server->manager    = $request->manager;
        $server->password   = $request->password;
        $server->save();

        $message = 'Server was created successfully';

        return response()->json( [
            'item'      => $server,
            'message'   => $message
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Server  $server
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Server $server)
    {
        $request->validate([
            'id'        => 'nullable|numeric',
            'name'      => 'nullable|string',
            'url'       => 'nullable|string',
            'manager'   => 'nullable|string',
            'password'  => 'nullable|string',
        ]);
        
        $server->name       = $request->name;
        $server->url        = $request->url;
        $server->manager    = $request->manager;
        $server->password   = $request->password;
        $server->save();

        $message = 'Server was updated successfully';

        return response()->json( [
            'item'      => $server,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Server  $server
     * @return \Illuminate\Http\Response
     */
    public function destroy($server)
    {
        $server = Server::destroy($server);

        return response()->json( [
            'message'   => 'Server deleted successfully',
        ], 200); 
    }
}

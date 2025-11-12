<?php

namespace App\Http\Controllers;

use App\Models\WhitelistIp;
use Illuminate\Http\Request;

class WhitelistIpController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $ips = WhitelistIp::all();
        
        return response()->json($ips, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'ipAddress' => 'required|ip',
            'comment'   => 'string',
        ]);

        $message = 'IP was added to whitelist successfully';
    
        $ip = new WhitelistIp();
        $ip->ip = $request->ipAddress;
        $ip->comment = $request->comment;
        $ip->save();

        return response()->json( [
            'item'      => $ip,
            'message'   => $message
        ], 200);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, WhitelistIp $ip)
    {
        $message = 'IP was updated successfully';
        $ip->ip = $request->ipAddress;
        $ip->comment = $request->comment;
        $ip->save();

        return response()->json( [
            'item'      => $ip,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $country = WhitelistIp::destroy($id);

        return response()->json( [
            'message'   => 'IP was deleted from whitelist successfully',
        ], 200);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Whitelabel;
use Illuminate\Http\Request;

class WhitelabelController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $whitelabels = Whitelabel::with('products')->get();

        return response()->json($whitelabels, 200);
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
            'name'          => 'required|string',
            'url'           => 'required|string',
            'email'         => 'required|email',
            'description'   => 'nullable|string',
            'products'      => 'nullable'
        ]);

        $whitelabel = new Whitelabel();
        $whitelabel->name = $request->name;
        $whitelabel->url = $request->url;
        $whitelabel->email = $request->email;
        $whitelabel->description = $request->description;
        $whitelabel->save();

        if($request->products) $whitelabel->products()->saveMany( $request->products );

        $message = 'Whitelabel was created successfully';

        return response()->json( [
            'item'      => $whitelabel,
            'message'   => $message
        ], 200);       
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Whitelabel  $whitelabel
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Whitelabel $whitelabel)
    {

        $whitelabel = Whitelabel::findOrFail($request->id);    
        $whitelabel->name = $request->name;
        $whitelabel->url = $request->url;
        $whitelabel->email = $request->email;
        $whitelabel->description = $request->description;
        $whitelabel->save();

        if($request->products) $whitelabel->products()->saveMany( $request->products );

        $message = 'Whitelabel was updated successfully';

        return response()->json( [
            'item'      => $whitelabel,
            'message'   => $message
        ], 200);       
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Whitelabel  $whitelabel
     * @return \Illuminate\Http\Response
     */
    public function destroy($whitelabel)
    {

        $whitelabel = Whitelabel::destroy($whitelabel);

        return response()->json( [
            'message'   => 'Whitelabel deleted successfully',
        ], 200); 
    }
}

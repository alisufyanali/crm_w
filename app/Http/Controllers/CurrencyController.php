<?php

namespace App\Http\Controllers;

use App\Models\Currency;
use Illuminate\Http\Request;

class CurrencyController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        
        $currencies = Currency::where('type', 'fiat')->get();
        
        return response()->json($currencies, 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    { 
        if($request->id) {        
            $new = Currency::find($request->id);
            $message = 'Currency was updated successfully';
        } else {
            $new = new Currency();
            $message = 'Currency was created successfully';
        }
        $new->name = $request->name;
        $new->code = $request->code;
        $new->symbol = $request->symbol;
        $new->type = $request->type;
        $new->save();

        return response()->json( [
            'item'      => $new,
            'message'   => $message
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {    
        $new = Currency::find($id);
        $message = 'Currency was updated successfully';
    
        $new->name = $request->name;
        $new->code = $request->code;
        $new->symbol = $request->symbol;
        $new->type = $request->type;
        $new->save();

        return response()->json( [
            'item'      => $new,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $currency = Currency::destroy($id);

        return response()->json( [
            'message'   => 'Currency deleted successfully',
        ], 200); 
    }

    public function getTypes() {
        return response()->json( [
            [ 'id' => 'fiat', 'name' => 'Fiat' ],
            [ 'id' => 'crypto', 'name' => 'Crypto' ],
        ], 200); 
    }
}

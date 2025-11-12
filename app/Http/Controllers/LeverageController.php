<?php

namespace App\Http\Controllers;

use App\Models\Leverage;
use Illuminate\Http\Request;

class LeverageController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $leverages = Leverage::all();
        
        return response()->json($leverages, 200);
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
            $new = Leverage::find($request->id);
            $message = 'Leverage was updated successfully';
        } else {
            $new = new Leverage();
            $message = 'Leverage was created successfully';
        }
        $new->name = $request->name;
        $new->leverage = $request->leverage;
        $new->save();

        return response()->json( [
            'item'      => $new,
            'message'   => $message
        ], 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Leverage  $leverage
     * @return \Illuminate\Http\Response
     */
    public function show(Leverage $leverage)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Leverage  $leverage
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        $new = Leverage::find($id);
        $message = 'Leverage was updated successfully';
    
        $new->name = $request->name;
        $new->leverage = $request->leverage;
        $new->save();

        return response()->json( [
            'item'      => $new,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Leverage  $leverage
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $currency = Leverage::destroy($id);

        return response()->json( [
            'message'   => 'Leverage deleted successfully',
        ], 200); 
    }
}

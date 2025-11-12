<?php

namespace App\Http\Controllers;

use App\Models\BlockedCountry;
use Illuminate\Http\Request;

class BlockedCountryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $countries = BlockedCountry::all();
        
        return response()->json($countries, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'code'  => 'required|string',
        ]);

        $message = 'Blocked country item was created successfully';
        $name = \Countries::getOne($request->code, 'en');
    
        $country = new BlockedCountry();
        $country->code = $request->code;
        $country->name = $name;
        $country->save();

        return response()->json( [
            'item'      => $country,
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
    public function update(Request $request, BlockedCountry $country)
    {
        $message = 'Blocked country item was updated successfully';
        $country->name = $request->name;
        $country->save();

        return response()->json( [
            'item'      => $country,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $country = BlockedCountry::destroy($id);

        return response()->json( [
            'message'   => 'Blocked country item was deleted successfully',
        ], 200);
    }
}

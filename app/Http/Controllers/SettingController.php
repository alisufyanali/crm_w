<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $settings = Setting::all();

        return response()->json( $settings, 200); 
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
            'name'          => 'required|string',
            'value'         => 'required|string',
            'description'   => 'nullable|string'
        ]);


        if($request->id) {
            $setting = Setting::findOrFail($request->id);
            $message = 'Setting was updated successfully';
        } else {
            $setting = new Setting();
            $message = 'Setting was created successfully';
        }
        $setting->name = $request->name;
        $setting->value = $request->value;
        $setting->description = $request->description;
        $setting->save();

        return response()->json( [
            'item'      => $setting,
            'message'   => $message
        ], 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Setting  $setting
     * @return \Illuminate\Http\Response
     */
    public function show(Setting $setting)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     *
     * @param  \App\Models\Setting  $setting
     * @return \Illuminate\Http\Response
     */
    public function edit(Setting $setting)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Setting  $setting
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Setting $setting)
    {
        $request->validate([
            'name'          => 'string',
            'value'         => 'string',
            'description'   => 'string'
        ]);

        $message = 'Setting was updated successfully';
        $setting->name = $request->name;
        $setting->value = $request->value;
        $setting->description = $request->description;
        $setting->save();

        return response()->json( [
            'item'      => $setting,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Setting  $setting
     * @return \Illuminate\Http\Response
     */
    public function destroy(Setting $setting)
    {
        $setting = Setting::destroy($setting);

        return response()->json( [
            'message'   => 'Setting deleted successfully',
        ], 200); 
    }
}

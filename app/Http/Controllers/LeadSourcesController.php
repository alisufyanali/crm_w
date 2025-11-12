<?php

namespace App\Http\Controllers;

use App\Models\LeadSource;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class LeadSourcesController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $leadSource = LeadSource::all();

        return response()->json( $leadSource, 200 );
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $source = new LeadSource();
        $source->fill($request->all());
        $source->key = Str::random(16);
        $source->save();

        return response()->json( [
            'item'      => $source,
            'message'   => 'Lead source created successfully',
        ], 200 );
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\LeadSource  $leadSource
     * @return \Illuminate\Http\Response
     */
    public function show(LeadSource $leadSource)
    {
        $source = LeadSource::findOfFail($leadSource->id);

        return response()->json( $source, 200); 
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\LeadSource  $leadSource
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, LeadSource $leadSource)
    {
        $source = Lead::findOfFail($leadSource->id);
        $source->fill($request->all());
        $source->save();

        return response()->json( [
            'message'   => 'Lead source updated successfully',
        ], 200); 
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\LeadSource  $leadSource
     * @return \Illuminate\Http\Response
     */
    public function destroy(LeadSource $leadSource)
    {
       $source = LeadSource::destroy($leadSource->id);

        return response()->json( [
            'message'   => 'Lead source deleted successfully',
        ], 200); 
    }
}

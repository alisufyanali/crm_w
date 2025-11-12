<?php

namespace App\Http\Controllers;

use App\Models\LeadStatus;
use Illuminate\Http\Request;

class LeadStatusesController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $leadStatuses = LeadStatus::all();

        return response()->json( $leadStatuses, 200 );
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
            'value'         => 'required|string'
        ]);

        if($request->id) {
            $status = LeadStatus::findOrFail($request->id);
            $message = 'Lead status was updated successfully';
        } else {
            $status = new LeadStatus();
            $message = 'Lead status was created successfully';
        }
        $status->fill($request->all());
        $status->save();

        return response()->json( [
            'item'      => $status,
            'message'   => $message
        ], 200);
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\LeadStatus  $leadStatus
     * @return \Illuminate\Http\Response
     */
    public function show(LeadStatus $leadStatus)
    {
        $status = LeadStatus::findOfFail($leadSource->id);

        return response()->json( $status, 200); 
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\LeadStatus  $leadStatus
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, LeadStatus $leadStatus)
    {
        $source = LeadStatus::findOfFail($leadStatus->id);
        $source->fill($request->all());
        $source->save();

        return response()->json( [
            'message'   => 'Lead source updated successfully',
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\LeadStatus  $leadStatus
     * @return \Illuminate\Http\Response
     */
    public function destroy(LeadStatus $leadStatus)
    {
       $status = LeadStatus::destroy($leadStatus->id);

        return response()->json( [
            'message'   => 'Lead status deleted successfully',
        ], 200);     }
}

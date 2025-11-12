<?php

namespace App\Http\Controllers;

use App\Models\Download;
use Illuminate\Http\Request;

class DownloadController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $downloads = Download::all();

        return response()->json($downloads, 200);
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
            'name'      => 'nullable|string',
            'category'  => 'nullable|string',
            'icon'      => 'nullable|string',
            'url'       => 'nullable|string',
        ]);

        $download = new Download();
        $message = 'Download was created successfully';
        $download->name = $request->name;
        $download->category = $request->category;
        $download->icon = $request->icon;
        $download->url = $request->url;
        $download->save();

        return response()->json( [
            'item'      => $download,
            'message'   => $message
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Download  $download
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Download $download)
    {
        $request->validate([
            'id'        => 'nullable|numeric',
            'name'      => 'nullable|string',
            'category'  => 'nullable|string',
            'icon'      => 'nullable|string',
            'url'       => 'nullable|string',
        ]);

        
        $download = Download::findOrFail($request->id);
        $message = 'Download was updated successfully';
    
        $download->name = $request->name;
        $download->category = $request->category;
        $download->icon = $request->icon;
        $download->url = $request->url;
        $download->save();

        return response()->json( [
            'item'      => $download,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Download  $download
     * @return \Illuminate\Http\Response
     */
    public function destroy($download)
    {
        $download = Download::destroy($download);

        return response()->json( [
            'message'   => 'Download deleted successfully',
        ], 200);
    }
}

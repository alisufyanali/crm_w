<?php

namespace App\Http\Controllers;

use App\Models\Notes;
use Illuminate\Http\Request;

class NotesController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index($user_id)
    {
        $notes = Notes::where('user_id', $user_id)->get();

        return response()->json($notes, 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store($id, Request $request)
    {
        $notes = new Notes();
        $fields = $request->only($notes->getFillable());
		$notes->fill($fields);
        $notes->user_id = $id;
		$notes->save();

		return response()->json( [
			'message'   => 'Note created successfully',
			'item'      => $notes
		], 200); 
    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Notes  $notes
     * @return \Illuminate\Http\Response
     */
    public function show(Notes $notes)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Notes  $notes
     * @return \Illuminate\Http\Response
     */
    public function update($id, Request $request, $note)
    {
        $notes = Notes::find($note);
        if(!$notes) $notes = new Notes();
        $fields = $request->only($notes->getFillable());
		$notes->fill($fields);
        $notes->user_id = $id;
		$notes->save();

		return response()->json( [
			'message'   => 'Note updated successfully',
			'item'      => $notes
		], 200); 
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Notes  $notes
     * @return \Illuminate\Http\Response
     */
    public function destroy($id, $notes)
    {
        $note = Notes::find($notes);
        if($note) {
            $note->delete();
            return response()->json( [
                'message'   => 'Note deleted successfully',
            ], 200);
        }
    }
}

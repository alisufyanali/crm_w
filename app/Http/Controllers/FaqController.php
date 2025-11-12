<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $faqs = Faq::all();

        return response()->json($faqs, 200);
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
            'category'  => 'required|string',
            'question'  => 'required|string',
            'answer'    => 'required|string',
        ]);

        $message = 'FAQ item was created successfully';
    
        $faq = new Faq();
        $faq->category = $request->category;
        $faq->question = $request->question;
        $faq->answer = $request->answer;
        $faq->save();

        return response()->json( [
            'item'      => $faq,
            'message'   => $message
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Faq  $faq
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Faq $faq)
    {
        $message = 'FAQ item was updated successfully';

        $faq->category = $request->category;
        $faq->question = $request->question;
        $faq->answer = $request->answer;
        $faq->save();

        return response()->json( [
            'item'      => $faq,
            'message'   => $message
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Faq  $faq
     * @return \Illuminate\Http\Response
     */
    public function destroy($faq)
    {
        $faq = Faq::destroy($faq);

        return response()->json( [
            'message'   => 'FAQ item was deleted successfully',
        ], 200);
    }
}

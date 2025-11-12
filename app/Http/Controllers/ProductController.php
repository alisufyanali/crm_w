<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Whitelabel;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $products = Product::with('whitelabels')->get();

        return response()->json($products, 200);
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
            'id'        => 'nullable|numeric',
            'name'      => 'nullable|string',
            'comment'   => 'nullable|string',
        ]);

        if($request->id) {
            $product = Product::findOrFail($request->id);
            $message = 'Product was updated successfully';
        } else {
            $product = new Product();
            $message = 'Product was created successfully';
        }
        $product->name = $request->name;
        $product->comment = $request->comment;
        $product->save();

        if($request->whitelabels) {
            $product->whitelabels()->sync( $request->whitelabels );
        }

        $product = Product::findOrFail($product->id)->with('whitelabels')->get();

        return response()->json( [
            'item'      => $product,
            'message'   => $message
        ], 200); 
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Product  $product
     * @return \Illuminate\Http\Response
     */
    public function destroy($product)
    {

        Product::destroy($product);

        return response()->json( [
            'message'   => 'Product deleted successfully',
        ], 200); 
    }
}

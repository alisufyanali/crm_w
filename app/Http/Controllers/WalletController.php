<?php

namespace App\Http\Controllers;

use Auth;
use App\Models\User;
use App\Models\Wallet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

use App\Events\WalletCreated;
use App\Events\WalletChanged;

class WalletController extends Controller
{

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

        $wallets = Wallet::with('currency')->where('user_id', $user->id)->get();

        return response()->json($wallets, 200);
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
            'address'       => 'required|string',
            'currency'      => 'required|numeric',
            'status'        => 'nullable|string',
            'comment'       => 'nullable|string',
        ]);

        $message = 'Wallet created successfully';
        $user = auth()->user();

        $wallet = new Wallet();
        $wallet->name = $request->name;
        $wallet->address = $request->address;
		$wallet->user()->associate($user->id);
        $wallet->currency()->associate($request->currency);

        if($wallet->status !== null) $wallet->status = $request->status;
        if($wallet->comment !== null) $wallet->comment = $request->comment;

		$wallet->holder_first_name = $request->holder_first_name;
		$wallet->holder_last_name = $request->holder_last_name;
		$wallet->cpf_cnpg = $request->cpf_cnpg;
		$wallet->pix_key = $request->pix_key;

        $wallet->save();

        $wallet->load('currency');

        WalletCreated::dispatch( $wallet );

        return response()->json( [
            'item'      => $wallet,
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
        $message = 'Wallet updated successfully';
        $user = auth()->user();

        $wallet = Wallet::find($id);
        $wallet->name = $request->name;
        $wallet->address = $request->address;
		$wallet->user()->associate($user->id);
        $wallet->currency()->associate($request->currency);

        if($wallet->status !== null) $wallet->status = $request->status;
        if($wallet->comment !== null) $wallet->comment = $request->comment;

		$wallet->holder_first_name = $request->holder_first_name;
		$wallet->holder_last_name = $request->holder_last_name;
		$wallet->cpf_cnpg = $request->cpf_cnpg;
		$wallet->pix_key = $request->pix_key;

        $wallet->save();

        $wallet->load('currency');

        WalletChanged::dispatch( $wallet );

        return response()->json( [
            'item'      => $wallet,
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
        Wallet::destroy($id);

        return response()->json( [
            'message'   => 'Wallet deleted successfully',
        ], 200); 
    }
}

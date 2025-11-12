<?php

namespace App\Http\Controllers;

use App\Helper\Helper;
use App\Models\LeverageRequest;
use App\Models\Leverage;
use App\Models\Account;
use App\Models\Server;
use App\Models\User;
use App\Events\LeverageRequestCreated;
use App\Events\LeverageRequestApproved;
use App\Events\LeverageRequestDenied;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class LeverageRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $requests = LeverageRequest::where('status', 'Pending')->get();//('status', null);

        foreach ($requests as $request) {
            $request['user'] = User::find( $request->user_id );
            $request['account'] = User::find( $request->account_id );
            $request['leverage'] = Leverage::find( $request->leverage_id );
        }

        return response()->json($requests, 200); 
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
            'user'      => 'nullable|numeric',
            'account_id'=> 'nullable|numeric',
            'leverage'  => 'nullable|numeric',
            'status'    => 'nullable',
        ]);

        if($request->id) {
            $leverageRequest = LeverageRequest::findOrFail($request->id);
            $message = 'Leverage request was updated successfully';
        } else {
            $leverageRequest = new LeverageRequest();
            $message = 'Leverage request was created successfully';
        }

        $leverageRequest->user_id = $request->user;
        $leverageRequest->account_id = $request->account_id;
        $leverageRequest->leverage()->associate ( Leverage::find($request->leverage));
        $leverageRequest->status = $request->status;
        $leverageRequest->save();

        if( $request->status === true ) {
            $leverageRequest->delete();
        } else {
            event( new LeverageRequestCreated( $leverageRequest ) );
        }

        return response()->json( [
            'item'      => $leverageRequest,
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
    public function update($id)
    {
        $leverageRequest = LeverageRequest::find($id);

        $account = Account::where('account', $leverageRequest->account_id)->first();
        $leverage = Leverage::find($leverageRequest->leverage_id);
        $server = Server::find($account->server_id);

        $response = Helper::post( $server, 'SetAccountLeverage', [
            'Login'     => $leverageRequest->account_id,
            'Leverage'  => $leverage->leverage
        ]);

        if ( $response->successful() ) {
            $leverageRequest->status = 'Completed';
            $leverageRequest->save();

            event( new LeverageRequestApproved( $leverageRequest ) );

            return response()->json( [
                'message' => 'Account leverage changed successfully'
            ], 200); 
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        $leverageRequest = LeverageRequest::findOrFail($id);

        event( new LeverageRequestDenied($leverageRequest) );

        $leverageRequest->delete();

        return response()->json( [
            'message'   => 'Leverage request was deleted successfully',
        ], 200);
    }
}

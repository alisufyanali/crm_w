<?php

namespace App\Http\Controllers;

use App\Helper\Helper;
use App\Models\LiveRequest;
use App\Models\Leverage;
use App\Models\Account;
use App\Models\AccountType;
use App\Models\Server;
use App\Models\Currency;
use App\Models\User;
use App\Models\BonusHistory;
use App\Models\Setting;
use App\Events\NewLiveAccount;
use App\Events\AdditionalLiveAccount;
use App\Events\LiveAccountRequest;
use App\Events\AdditionalLiveAccountRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class LiveRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        $requests = LiveRequest::where('status', 'Pending')->get();//('status', null);

        foreach ($requests as $request) {
            $request['user'] = User::find( $request->user_id );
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
            'user'          => 'required|numeric',
            'type_id'       => 'required|numeric',
            'currency_id'   => 'required|numeric',
            'leverage'      => 'nullable|numeric',
            'password'      => 'required|string',
            'status'        => 'nullable',
        ]);

        $accType = AccountType::find($request->type_id);
        $currency = Currency::find($request->currency_id);

        $liveRequest = new LiveRequest();
        $liveRequest->user_id = $request->user;
        $liveRequest->type_id = $request->type_id;
        $liveRequest->group_id = $accType->groups[0];
        $liveRequest->currency_id = $request->currency_id;
        $liveRequest->leverage()->associate ( Leverage::find($request->leverage));
        $liveRequest->password = $request->password;
        $liveRequest->status = $request->status;
        $liveRequest->save();

        $message = 'Live account request was created successfully';

        $user = User::find($request->user_id);

        Log::info( $user->liveAccounts->count() >= 1 );
        
        if( $user->liveAccounts->count() >= 1 ) {
            event(new AdditionalLiveAccountRequest( $liveRequest ));
        } else {
            event(new LiveAccountRequest( $liveRequest ));
        }

        return response()->json( [
            'item'      => $liveRequest,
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
        $liveRequest = LiveRequest::find($id);

        $live = AccountType::where('name', '!=', 'Demo')->first();
        $server = Server::find($live->server_id);

        $new = new Request;
        $new->user = $liveRequest->user_id;
        $new->password = Helper::decrypt($liveRequest->password);
        $new->server_id = $server->id;
        $new->type = $liveRequest->type_id;
        $new->group = $liveRequest->group_id;
        $new->leverage = $liveRequest->leverage_id;

        $account = AccountController::createAccount($new);
        
        if ( !!$account ) {
            $user = User::find($liveRequest->user_id);
            $acc =  Account::find($account->id);
            
            if( $user->liveAccounts->count() > 1 ) {
                event(new AdditionalLiveAccount( $acc, $new->password ));
            } else {
                event(new NewLiveAccount($acc, $new->password ));
            }

            // $liveRequest->status = 'Completed';
            // $liveRequest->save();

            // OR

            $liveRequest->delete();

            // Credit a bonus
            /* $user = User::find( $liveRequest->user_id );

            $payload['Login'] = $account->account;
            $payload['Amount'] = $user->bonus;
            $payload['Comment'] = 'Entry bonus';

            $result = Helper::post( $server, 'Credit', $payload );


            $bonus = Setting::where('name', 'Entry bonus')->first();

            $bonusHistory = new BonusHistory;
            $bonusHistory->user_id = $user->id;
            $bonusHistory->amount = $bonus->value;
            $bonusHistory->comment =  'Credit bonus to MT';
            $bonusHistory->save();

            $user->bonus = 0;
            $user->save();*/

            return response()->json( [
                'message' => 'Live account is successfully created'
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
        $liveRequest = LiveRequest::findOrFail($id);
        $liveRequest->delete();

        return response()->json( [
            'message'   => 'Live account request was deleted successfully',
        ], 200);
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Currency;
use App\Models\Leverage;
use App\Models\AccountType;
use App\Events\UserKYCRejected;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Hash;

class UserRequestController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
	{
		$users = User::where('status', 'Pending')->get();
        if( $request->graveyard ) {
		    $users = User::onlyTrashed()->where('status', 'Pending')->get();
        }
		foreach ($users as $user) {
			/*$user['name'] = $user->firstname . ' ' . $user->lastname;
			$user['products'] = $user->products()->get();
			$user['referred_by'] = $user->referred_by()->get()->count();
			$user['currency'] = Currency::find( $user['currency'] );
			$user['leverage'] = Leverage::find( $user['leverage'] );
            $user['country'] = [ 'id' => $user->country, 'name' => \Countries::getOne($user['country'], $user['locale']) ];
            $user['type'] = AccountType::find( $user['type'] );*/

			$user = UserController::fastFormatUser($user);
		}

		return response()->json($users, 200);
    }

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        //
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
        $user = User::find($id);

        $fields = $request->only($user->getFillable());
		if($request->has('password') && $request->filled('password') ) $user->password = Hash::make($request->password);
		
		$user->fill($fields);
		$user->save();

		$user = UserController::formatUser($user);

		return response()->json( [
			'message'   => 'User request updated successfully',
			'item'      => $user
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
        $user = User::find($id);
        $user->status = 'Rejected';
        $user->save();

        event( new UserKYCRejected( $user ) );

        return response()->json( [
            'message'   => 'User KYC rejected successfully',
        ], 200);
    }
}

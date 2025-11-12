<?php

namespace App\Http\Controllers\Auth;

use Auth;
use App\Http\Controllers\Controller;
use App\Providers\RouteServiceProvider;
use Illuminate\Foundation\Auth\ResetsPasswords;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ResetPasswordController extends Controller
{
	/*
	|--------------------------------------------------------------------------
	| Password Reset Controller
	|--------------------------------------------------------------------------
	|
	| This controller is responsible for handling password reset requests
	| and uses a simple trait to include this behavior. You're free to
	| explore this trait and override any methods you wish to tweak.
	|
	*/

	use ResetsPasswords;

	/**
	 * Where to redirect users after resetting their password.
	 *
	 * @var string
	 */
	protected $redirectTo = RouteServiceProvider::HOME;

	public function reset(Request $request)
	{
		$request->validate([
			'current_password' => 'required|string',
			'password' => 'required|string',
		]);

		$user = Auth::user();
		if(Hash::check($request->current_password, $user->password)) {

			if(Hash::check($request->password, $user->password)) {

				return response()->json([ 'message' => 'Your new password must be different from your previous password', 'errors' => ['password' => 'Your new password must be different from your previous password'] ], 200);

			} else {
				$user->password = Hash::make($request->password);
				$user->save();

				return response()->json([ 'message' => 'Password changed successfully' ], 200);
			}

		} else {

			return response()->json([ 'message' => 'Current password invalid', 'errors' => ['current_password' => 'Current password invalid'] ], 422);

		}
	}
}

<?php

namespace App\Http\Controllers\Auth;

use Carbon\Carbon;
use App\Notifications\PasswordResetRequest;
use App\Notifications\PasswordResetSuccess;
use App\Models\User;
use App\Models\PasswordReset;
use App\Models\AccountType;
use App\Models\Currency;
use App\Http\Controllers\Controller;
use App\Http\Controllers\UserController;
//use Illuminate\Foundation\Auth\SendsPasswordResetEmails;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Event;
use App\Events\ResetPassword;

class ForgotPasswordController extends Controller
{
	/*
	|--------------------------------------------------------------------------
	| Password Reset Controller
	|--------------------------------------------------------------------------
	|
	| This controller is responsible for handling password reset emails and
	| includes a trait which assists in sending these notifications from
	| your application to your users. Feel free to explore this trait.
	|
	*/

	//use SendsPasswordResetEmails;

	/**
	 * Create token password reset
	 *
	 * @param  [string] email
	 * @return [string] message
	 */
	public function create(Request $request)
	{
		$request->validate([
			'email' => 'required|string|email',
		]);
		$user = User::where('email', $request->email)->first();
		if (!$user)
			return response()->json([
				'message' => "We can't find a user with that e-mail address.'"
			], 404);
		$passwordReset = PasswordReset::updateOrCreate(
			[ 'email' => $user->email ],
			[
				'email' => $user->email,
				'token' => Str::random(60)
			]
		);
		if ($user && $passwordReset)


			Event::dispatch(new ResetPassword($user, url('/password/' . $passwordReset->token )) );
			
			/*$user->notify(
				new PasswordResetRequest($passwordReset->token)
			);*/
		return response()->json([
			'message' => 'We have e-mailed your password reset link!'
		], 200);/*
		return response()->json([
			'message' => 'We have e-mailed your password reset link!',
			'link' => url('/password/' . $passwordReset->token )
		]);*/
	}
	/**
	 * Find token password reset
	 *
	 * @param  [string] $token
	 * @return [string] message
	 * @return [json] passwordReset object
	 */
	public function find(Request $request)
	{
		$passwordReset = PasswordReset::where('token', $request->token)->first();
		if (!$passwordReset)
			return response()->json([
				'message' => 'This password reset token is invalid.'
			], 404);
		if (Carbon::parse($passwordReset->updated_at)->addMinutes(720)->isPast()) {
			$passwordReset->delete();
			return response()->json([
				'message' => 'This password reset token is invalid.'
			], 404);
		}
		return response()->json($passwordReset, 200);
	}
	 /**
	 * Reset password
	 *
	 * @param  [string] email
	 * @param  [string] password
	 * @param  [string] password_confirmation
	 * @param  [string] token
	 * @return [string] message
	 * @return [json] user object
	 */
	public function reset(Request $request)
	{
		$request->validate([
			'email' => 'required|string|email',
			'password' => 'required|string|confirmed',
			'token' => 'required|string'
		]);
		$passwordReset = PasswordReset::where([
			['token', $request->token],
			['email', $request->email]
		])->first();
		if (!$passwordReset)
			return response()->json([
				'message' => 'This password reset token is invalid.'
			], 404);
		$user = User::where('email', $passwordReset->email)->first();
		if (!$user)
			return response()->json([
				'message' => "We can't find a user with that e-mail address."
			], 404);
		$user->password = Hash::make($request->password);
		$user->save();
		$passwordReset->delete();
		$user->notify(new PasswordResetSuccess($passwordReset));
		$user->generateToken();

		$user = UserController::formatUser($user);

		return response()->json([ 'user' => $user, 'message' => 'Your password changed successfully'], 200);
	}
}

<?php

namespace App\Http\Controllers\Auth;

use App\Models\User;
use App\Models\Currency;
use App\Models\Promo;
use App\Models\Role;
use App\Models\Setting;
use App\Models\AccountType;
use App\Http\Controllers\Controller;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PromoController;
use App\Http\Controllers\LeadsController;
use App\Providers\RouteServiceProvider;
use Illuminate\Foundation\Auth\RegistersUsers;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Auth\Events\Registered;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;


class RegisterController extends Controller
{
	/*
	|--------------------------------------------------------------------------
	| Register Controller
	|--------------------------------------------------------------------------
	|
	| This controller handles the registration of new users as well as their
	| validation and creation. By default this controller uses a trait to
	| provide this functionality without requiring any additional code.
	|
	*/

	use RegistersUsers;

	/**
	 * Where to redirect users after registration.
	 *
	 * @var string
	 */
	protected $redirectTo = RouteServiceProvider::HOME;

	/**
	 * Create a new controller instance.
	 *
	 * @return void
	 */
	public function __construct()
	{
		$this->middleware('guest');
	}

	/**
	 * Get a validator for an incoming registration request.
	 *
	 * @param  array  $data
	 * @return \Illuminate\Contracts\Validation\Validator
	 */
	protected function validator(array $data)
	{
		return Validator::make($data, [
			'firstname' => ['required', 'string', 'max:255'],
			'lastname' => ['required', 'string', 'max:255'],
			'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
			'phone'	=> ['nullable', 'string', 'max:32'],
			'country' => ['required', 'string', 'max:255'],
			'currency' => ['required', 'integer', 'max:255'],
			'password' => ['required', 'string', 'min:8'],
			'promocode'	=> ['nullable', 'string', 'max:32']
		]);
	}

	/**
	 * Create a new user instance after a valid registration.
	 *
	 * @param  array  $data
	 * @return \App\User
	 */
	protected function create(array $data)
	{
		$user = new User;
		$user->firstname = $data['firstname'];
		$user->lastname = $data['lastname'];
		$user->email = $data['email'];
		$user->country = $data['country'];
		$user->currency = $data['currency'];
		$user->password = Hash::make($data['password']);

		if(array_key_exists('phone', $data) && !empty($data['phone']) ) {
			$user->phone = preg_replace('/\D+/', '', $data['phone']);
		}

		$type = Setting::where('name', 'Show Popup')->firstOrFail();

		$typeIsSet = filter_var($type->value, FILTER_VALIDATE_BOOLEAN);

		if( !$typeIsSet ) {
			$current_type = Setting::where('name', 'Default type')->firstOrFail();
			$account_type = AccountType::where('name', $current_type->value)->firstOrFail();
			$user->type = $account_type->id;
		}

		$user->save();

		if(array_key_exists('promocode', $data)) {
			$code = PromoController::register($data['promocode'], $user);
			if($code) {
				$user->promo_id = $code->id;
				$user->referred_by = $code->user_id;
				$user->save();
			}
		}

		LeadsController::matchUser($user);

		return $user;
	}

	public function register(Request $request)
	{
		// Here the request is validated. The validator method is located
		// inside the RegisterController, and makes sure the name, email
		// password and password_confirmation fields are required.
		$this->validator($request->all())->validate();

		// A Registered event is created and will trigger any relevant
		// observers, such as sending a confirmation email or any 
		// code that needs to be run as soon as the user is created.
		//return $this->create($request->all());

		event(new Registered($user = $this->create($request->all())));

		//Create new promo for user
		$promo = new Promo;
        $promo->user_id = $user->id;
        $promo->code = Str::random(8);
        $promo->name = 'Invite your friends';

        $traderRole = Role::where('slug', 'trader')->first();
        $traderPermissions = $traderRole->permissions;

		$user->roles()->attach( $traderRole );
		$user->permissions()->attach( $traderPermissions );
        $user->promos()->saveMany( [ $promo ] );

		// After the user is created, he's logged in.
		$this->guard()->login($user);

		// And finally this is the hook that we want. If there is no
		// registered() method or it returns null, redirect him to
		// some other URL. In our case, we just need to implement
		// that method to return the correct response.
		return $this->registered($request, $user)
						?: redirect($this->redirectPath());
	}
	protected function registered(Request $request, $user)
	{
		$user->generateToken();
		
		$user = UserController::formatUser($user);

		return response()->json(['data' => $user], 201);
	}
}

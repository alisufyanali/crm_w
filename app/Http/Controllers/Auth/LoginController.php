<?php

namespace App\Http\Controllers\Auth;

use Auth;
use App\Helper\Helper;
use App\Models\Account;
use App\Models\User;
use App\Models\AccountType;
use App\Models\Currency;
use App\Models\Server;
use App\Models\Group;
use App\Http\Controllers\Controller;
use App\Http\Controllers\AccountController;
use App\Http\Controllers\UserController;
use App\Providers\RouteServiceProvider;
use Illuminate\Foundation\Auth\AuthenticatesUsers;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Session;

class LoginController extends Controller
{
	/*
	|--------------------------------------------------------------------------
	| Login Controller
	|--------------------------------------------------------------------------
	|
	| This controller handles authenticating users for the application and
	| redirecting them to your home screen. The controller uses a trait
	| to conveniently provide its functionality to your applications.
	|
	*/

	use AuthenticatesUsers;

	/**
	 * Where to redirect users after login.
	 *
	 * @var string
	 */
	protected $redirectTo = RouteServiceProvider::HOME;

 
    /**
     * Login username to be used by the controller.
     *
     * @var string
     */
    protected $login;

	protected function validateEmail(Request $request)
	{
		$this->validate($request, [
			'email' => 'required|exists:users',
			'password' => 'required'
		]);
	}

	protected function validateAccount(Request $request)
	{
		$this->validate($request, [
			'account'	=> 'nullable|exists:accounts',
			'password' => 'required'
		]);
	}

	protected function sendFailedLoginResponse()
	{
		return response()->json([ 'message' => 'Password invalid', 'errors' => ['password' => 'Password invalid'] ], 401);
	}

	/**
     * Get the login username to be used by the controller.
     *
     * @return string
     */
    public function findType()
    {
        $login = request()->input('login');
 
        $fieldType = filter_var($login, FILTER_VALIDATE_EMAIL) ? 'email' : 'account';
 
        request()->merge([$fieldType => $login]);
 
        return $fieldType;
    }
    /**
     * Get account property.
     *
     * @return string
     */
    public function account()
    {
        return Account::find($this->login);
    }


    public function attemptAccountLogin(Request $request) {
    	$account = Account::where('account', $request->account)->first();
    	$password = $request->password;

    	$server = Server::findOrFail( $account->server_id );

    	$endpoint = $server->url .'/ManagerAPI/CheckAccountPassword?login=' . $account->account . '&password=' . $password;
    	$response = Http::get($endpoint);
    	return $response;
    	return response()->json($response, 200, [], JSON_NUMERIC_CHECK);

    }
	/**
	 * Create a new controller instance.
	 *
	 * @return void
	 */
	public function __construct()
	{
		$this->middleware('guest')->except('logout');

        $this->login = $this->findType();
	}

	public function login(Request $request)
	{
		if( $this->login === 'email') {

			$this->validateEmail($request);

			if ($this->attemptLogin($request)) {
				$user = $this->guard()->user();
				$user->generateToken();

				$user = UserController::formatUser($user);

				return response()->json($user, 200, [], JSON_NUMERIC_CHECK);
			}
		} elseif( $this->login === 'account' ) {
			$this->validateAccount($request);
			if ($this->attemptAccountLogin($request)) {
				$account = Account::where('account', $request->account)->first();
				Auth::loginUsingId($account->user->id);

				$user = $this->guard()->user();

				$user->generateToken();

				$user = UserController::formatUser($user);

				return response()->json($user, 200, [], JSON_NUMERIC_CHECK);
			}
		}

		return $this->sendFailedLoginResponse($request);
	}
	protected function unauthenticated($request, AuthenticationException $exception)
	{
		return response()->json(['error' => 'Unauthenticated'], 401);
	}

	public function logout(Request $request)
	{
		$user = Auth::guard('api')->user();

		if ($user) {
			$user->api_token = null;
			$user->save();
		}

		return response()->json(['data' => 'User logged out.'], 200);
	}

	public function loginDirect(Request $request, $id)
	{
		Auth::logout();
		Session::flush();

    	$account = Account::where('account', $id)->first();
		if($account === null) {
			$server = Server::find(1);
			//search foreach server
			$acc = Helper::get( $server, 'GetAccount?login=' . $id );
			$group = Group::where('name', $acc['GroupName'])->first();

			$new = new Account;
			$new->account = $acc['Id'];
			$new->reason = $request->reason ? $request->reason : null;
			$new->server_id = $server->id;
			$new->group_id = $group->id;
			$new->save();

			$user = User::where('email', $acc['Email'])->first();
			Log::info($user);
			if ($user == null) {
				$user = AccountController::createUserFromAccount($acc);
			}
			$user->accounts()->save( $new );
		} else {
			$server = Server::find(1);
		}

		/*$account = Account::where('account', $id)->first();
		if($account !== null) {
    		$server = Server::find( $account->server_id );
		} else {
			$server = Server::find(1);
		}*/
		//dd($server->webtrader);
		//dd(parse_url($request->server('HTTP_REFERER')));
		//dd(parse_url($server->webtrader)['host']);

		//dd(parse_url($request->server('HTTP_REFERER'))['host'] === parse_url($server->webtrader)['host'] );
		//return redirect('/login');
		if( $request->server('HTTP_REFERER') !== '' && $request->server('HTTP_REFERER') !== null ) {
			if( parse_url($request->server('HTTP_REFERER'))['host'] === parse_url($server->webtrader)['host'] ) {
				
				Auth::loginUsingId($account->user->id);

				$user = $this->guard()->user();

				$user->generateToken();

				return view('app');

			} else {
				return redirect('/login');
			}
		} else {
			return redirect('/login');
		}
	}

	public function loginDirectApi(Request $request, $id)
	{
		return 'Test';
	}
}

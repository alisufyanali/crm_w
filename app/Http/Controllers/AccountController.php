<?php

namespace App\Http\Controllers;

use Auth;
use App\Helper\Helper;
use Carbon\Carbon;
use App\Models\Account;
use App\Models\AccountType;
use App\Models\Deposit;
use App\Models\Server;
use App\Models\Leverage;
use App\Models\LeverageRequest;
use App\Models\Currency;
use App\Models\User;
use App\Models\Withdrawal;
use App\Models\Transfer;
use App\Models\Group;
use App\Models\Role;
use App\Models\Permission;
use App\Models\Setting;
use App\Models\Promo;
use App\Models\LiveRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\ValidationException;
use Illuminate\Support\Facades\Log;
use App\Events\NewDemoAccount;
use App\Events\NewLiveAccount;
use App\Events\LiveAccountRequest;
use App\Events\AdditionalLiveAccountRequest;
use App\Events\LeverageRequestCreated;


class AccountController extends Controller
{
	protected $token;

	/**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {

    	$accounts = Account::all();
		if( $request->graveyard ) {
			$accounts = Account::onlyTrashed()->get();
		}

		$accs = [];
		
		$grouped = $accounts->mapToGroups(function ($item, $key) {
		    return [ $item['server_id'] => $item['account'] ];
		})->toArray();

		foreach( $grouped as $server => $accounts ) {
			$server = Server::find($server);

			$response = Helper::get( $server, 'GetAccountsList?accounts[]=' . implode('&accounts[]=', $accounts) );
			
			if( !is_array( $response ) ) {
				foreach ($response->json() as $account) {
					$exist = Account::where('account', $account['Id'])->first();
					if( $request->graveyard ) {
						$exist = Account::onlyTrashed()->where('account', $account['Id'])->first();
					}
					if( !!$exist ) {
						$acc = self::formatUserAccount($account, $server);
						array_push( $accs, $acc );
					}
				}
			} else {
				if( mb_substr($response['error'], 0, 29 ) == 'TradesMarginGet returns FALSE') {
					$acc = explode("login ", $response['error'])[1];
					$account = Account::where('account', $acc)->firstOrFail();
    				$account->delete();
					Log::info('Account ' . $acc . ' deleted - not found on server');
				} else {
					return response()->json( $response, 404, [], JSON_NUMERIC_CHECK);
				}
			}
		}
		
		return response()->json( $accs, 200, [], JSON_NUMERIC_CHECK);
    }

	public function getUserAccounts(Request $request) {

		if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

		$accounts = Account::where('user_id', $user->id)->get();

		if(!!$accounts) {
			$results = [];
			foreach($accounts as $account) {
				$server = Server::find($account->server->id);
				$defaultAcc = $account;
				$response = Helper::get( $server, 'GetAccount?login=' . $defaultAcc->account );
				if($response !== null) {
					if(is_array($response)) {
						$account = $response;

						if($response['error'] && $response['error'] === 'TradesMarginGet returns FALSE for login ' . $defaultAcc->account ) {
							$defaultAcc->delete();
						} else {
							$user = self::formatUserAccount($account, $server);
							array_push( $results, $user );
						}

					} else {
						$account = $response->json();
						$user = self::formatUserAccount($account, $server);
						array_push( $results, $user );
					}
				}
			}
			return response()->json( $results, 200, [], JSON_NUMERIC_CHECK);
		} else {
			return response()->json( [
				'error' => [
					'message'	=> 'No accounts found',
					'code'		=> 'noAccounts'
				]
			], 200);
		}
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
            'user'		=> 'required|numeric',
            'serverID'	=> 'required|numeric',
            'group'		=> 'required|numeric',
            'leverage'	=> 'required|numeric',
            'password'	=> 'nullable|string',
            'Balance'	=> 'nullable|numeric'
        ]);
		/*
        $request->server_id = $request->serverID;
        $server = Server::findOrFail($request->serverID);
        $user = User::find($request->user);
        $group = Group::findOrFail($request->group);
        
		$country = isset($user->country) ? $user->country : '';
		$city = isset($user->city) ? $user->city : '';
		$state = isset($user->state) ? $user->state : '';
		$zipcode = isset($user->zipcode) ? $user->zipcode : '';
		$address = isset($user->address) ? $user->address : '';
		$phone = isset($user->phone) ? $user->phone : '';
		$payload = [
			"Group"		=> $group->name,
			"Name"		=> $user->firstname . ' ' . $user->lastname,
			"Email"		=> $user->email,
			"Country"	=> $country,
			"City"		=> $city,
			"State"		=> $state,
			"Zipcode"	=> $zipcode,
			"Address"	=> $address,
			"Phone"		=> $phone,
			"Leverage"	=> $request->leverage,
			"Deposit"	=> $request->Balance,
			"Password"	=> $request->password,
		];

		return response()->json( $payload, 200);

		$acc = Http::withToken($server->token)->get($server->url . '/ManagerAPI/GetAccount?login=' . $request->account);
		$acc = Helper::post( $server, 'CreateAccount', $payload );
		if(is_array($acc)) {
			return response()->json( $acc, 404);
		}*/

		$response = self::createAccount($request);
		if( isset( $response['error'] ) ) {
			return response()->json( [
				'error'     => $response['error'],
				'message'   => $response['error']
			], 404 );
		}
		$message = 'Account was created successfully';

		if(Group::find($response['group_id'])->type === 'demo') {
			event(new NewDemoAccount($response, $request->password));
		} else {
			event(new NewLiveAccount($response, $request->password));
		}

        return response()->json( [
            'item'      => $response,
            'message'   => $message
        ], 200);
    }
    /*
    $new = new Account;
		$new->account = $exist['Id'];

		$group = Group::where('name', $exist['GroupName'])->first();
		if(!$group) {
			$group = new Group;
			$group->name = $exist['GroupName'];
			$group->save();
		}

		$new->group_id = $group->id;
		$new->user_id = $user->id;
		$new->server_id = $server->id;
		$new->save();

		$response = $new;
    	$message = 'Account was created successfully';
    */

	/**
     * Update the specified resource.
     *
     * @param  \App\Models\Account  $account
     * @return \Illuminate\Http\Response
     */
    public function update( Request $request )
	{
		$request->validate([
            'id'		=> 'required|numeric',
            'serverID'	=> 'required|numeric',
            'group'		=> 'required|numeric',
            'leverage'	=> 'required|numeric',
            'password'	=> 'nullable|string',
            'balance'	=> 'nullable|numeric'
        ]);
        $user = User::find($request->user);
		$account = Account::where('account', $request->id)->first();
		$account->user()->associate($user->id);
		$account->server_id = $request->serverID;
		$account->group_id = $request->group;
		$account->save();
		$response = $account;
		$message = 'Account was updated successfully';


        return response()->json( [
            'item'      => $response,
            'message'   => $message
        ], 200);
	}

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\AccountType  $accountType
     * @return \Illuminate\Http\Response
     */
    public function destroy( $id )
    {
    	$account = Account::where('account', $id)->firstOrFail();
    	$account->delete();

        return response()->json( [
            'message'   => 'Account deleted successfully',
        ], 200);
    }

    public function goWebtrader (Request $request)
    {
    	$account = Account::where('account', $request->login)->first();
    	$server = Server::find($account->server_id);
    	$password = env('WEBTRADER_PASSWORD');
    	$url = $server->webtrader . '/login.dat';

    	return response()->json( [
            'url'   => $url,
            'password' => $password
        ], 200);
    }

	public function importAccounts (Request $request)
	{
		$request->validate([
			'type'		=> 'required|numeric',
			'groups'	=> 'required',
			'server_id'	=> 'required|numeric',
		]);

		$server = Server::findOrFail($request->server_id);
		$groups = [];

		// Create new groups if not existed, or search it in DB
		foreach( $request->groups as $group ) {
			$grp = Group::where('name', $group)->first();
			if( !$grp ) {
				$new = new Group;
				$new->name = $group;
				$new->save();
				$new->accountTypes()->attach($request->type);
				$group_id = $new->id;
			} else {
				$grp->accountTypes()->sync($request->type);
				$group_id = $grp->id;
			}

			array_push($groups, [ 'label' => $group, 'value' => $group_id ]);
		}

		$accounts = Helper::get( $server, 'GetAccounts' )->json();
		$accs = [];
		foreach ($accounts as $account) {
			$groupName = $account['GroupName'];
			if( in_array($groupName, $request->groups) ) {
				$exist = Account::where('account', $account['Id'])
								->where('server_id', $request->server_id)->first();
				if(!$exist) {
					$group = Group::where('name', $groupName)->first();
					$new = new Account;
					$new->account = $account['Id'];
					$new->reason = $request->reason ? $request->reason : null;
					$new->server_id = $request->server_id;
					$new->group_id = $group->id;
					$new->save();
					array_push($accs, $new);
				}
			}
		}

		foreach ($accs as $account) {
			$acc = Helper::get( $server, 'GetAccount?login=' . $account->account )->json();
			$user = User::where('email', $acc['Email'])->first();
			if ($user) {
				$user->accounts()->save( $account );
			} else {
				$user = self::createUserFromAccount($acc);
				$user->accounts()->save( $account );
			}
		}
		if(count($accs) > 0) {
			$icon = 'trophy';
			$message = 'Successfully imported ' . count($accs) . ' accounts.';
		} else {
			$icon = 'empty';
			$message = 'No new accounts found for import';
		}

		return response()->json([
			'icon'		=> $icon,
			'message'	=> $message,
			'data'		=> $accs,
		], 200, [], JSON_NUMERIC_CHECK);
	}
	
	public function changeAccountPassword(Request $request) {
		$request->validate([
			'id'				=> 'required|numeric',
			//'current_password'	=> 'required|string',
			'password'			=> 'required|confirmed|string',
		]);
		$account = Account::where('account', $request->id)->firstOrFail();
		$server = Server::find($account->server_id);

		$status = Helper::post( $server, 'SetAccountPassword', [
			'Login'			=> $request->id,
			'Password'		=> $request->password
		]);

		if(gettype($status) == 'object') $status = $status->json();

		if(array_key_exists('StackTrace', $status)) {
			return response()->json( [
				'error'		=> [ 'message' => $response['Message']  ]
			], 200);
		} else {
			return response()->json( [
				'message'	=> 'Your account password was successfully updated',
				'data'		=> $status,
			], 200); 
		}
	}

	public function resetAccountPassword(Request $request) {

		$request->validate([
			'id' => 'required|numeric',
		]);

		if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

		$account = Account::where('account', $request->id)->firstOrFail();
		$server = Server::find($account->server_id)->first();

		$response = Helper::get( $server, 'GetBalanceHistory?login=' . $account->account )->json();

		// Local update
		$new = Str::random(8);
		$account->password = $new;
		$account->save();
		
		return response()->json( [ 'message' => 'Please check your email. Your Account has been updated and a new random password has been generated.'], 200);

	}

	public function changeAccountLeverage(Request $request) {

		$request->validate([
			'account' => 'required|numeric',
			'leverage' => 'required|numeric',
		]);

		$account = Account::where('account', $request->account)->firstOrFail();
		$server = Server::find($account->server_id);
		$leverage = Leverage::find($request->leverage);

		$liveGroups = Group::where('type', 'live')->pluck('id');

		if( $liveGroups->doesntContain( $account->group_id )  ) {
			$response = Helper::post( $server, 'SetAccountLeverage', [
				'Login'		=> $request->account,
				'Leverage'	=> $leverage->leverage
			]);

			if ( $response->successful() ) {
				return response()->json( [
					'message' => 'Your account leverage was successfully updated',
					'account' => self::formatUserAccount($response->json(), $server)
				], 200); 
			}
		} else {
			if( $request->user_id ) {
				$user = User::find($request->user_id);
			} else {
				$user = Auth::user();
			}
			$leverageRequest = new LeverageRequest;
			$leverageRequest->status = 'Pending';
			$leverageRequest->account()->associate( $account->account );
			$leverageRequest->user()->associate( $user );
			$leverageRequest->leverage()->associate( $leverage );
			$leverageRequest->save();

			event( new LeverageRequestCreated( $leverageRequest ) );

			return response()->json( [
				'message' => 'Thank you! We will work on your request.'
			], 200);
		}
	}

	static public function getActivity($id) {
		$user = User::find($id);
		$activity = [];
		foreach ($user->accounts as $account) {
			$server = Server::find($account->server_id);
			$response = Helper::get( $server, 'GetTradeHistory?login=' . $account->account . '&count=10' )->json();
		
			$history = self::formatTradeHistory($response);
			if(!!$history) $activity[ $account->account ] = $history;

			/*$all = Deposit::where('account_id', $account->id)->get();

			if($all->count() > 0) {
				$deposits = [];
				foreach($all as $item) {
					$deposits[] = [
						'Order'		=> $item->id,
						'OpenTime'	=> $item->created_at,
						'Command'	=> 8,
						'Symbol'	=> $item->currency->code,
						'Profit'	=> $item->amount,
					];
				}
				Log::info($deposits);

				if(count($deposits) > 0) array_push($activity, [ $account->account => $deposits ]);
			}*/
		}
		return $activity;
	}

	public function getTradeHistory(Request $request)
	{
		$request->validate([
			'login' => 'required|numeric',
			'count' => 'required|numeric',
		]);

		$account = Account::where('account', $request->login )->first();
		//$user = User::find( $account->user_id );
		if($account) {
			$server = Server::find( $account->server_id );
		} else {
			$server = Server::find(1);
		}

		$response = Helper::get( $server, 'GetTradeHistory?login=' . $request->login . '&count=' . $request->count )->json();
		
		$history = self::formatTradeHistory($response);

		return response()->json($history, 200, [], JSON_NUMERIC_CHECK);

	}

	static public function formatTradeHistory($response)
	{
		$history = [];

		foreach ($response as $order) {
			if ( $order['Command'] !== 6 ) {
				if ( $order['Profit'] > 0 ) {
					$order['CloseTime'] = str_replace('T', ' ', $order['CloseTime']);
				}
				$order['OpenTime'] = str_replace('T', ' ', $order['OpenTime']);
				if( $order['Command'] === 0 ) {
					$order['Type'] = 'Buy';
				} else if( $order['Command'] === 1) {
					$order['Type'] = 'Sell';
				} else {
					$order['Type'] = '';
				}

				array_push($history, $order);
			}
		}

		return $history;
	}

	public function requestNewAccount(Request $request)
	{
		$request->validate([
			'type'		=> 'required|numeric',
			'currency'	=> 'required|numeric',
			'leverage'	=> 'required|numeric',
			'password'	=> 'required|string'
		]);

		$type = AccountType::findOrFail( $request->type );
		$server = Server::findOrFail( $type->server_id );
		$user = Auth::user();

		if(str_contains($type->name, 'emo')) {
			$demoType = AccountType::where('name', 'demo')->first();
			$groups = $demoType->groups->map(function ($item) {
				return $item->id;
			});
			$demoAccounts = Account::where('user_id', $user->id)->whereIn('group_id', $groups)->get();

			if( count($demoAccounts) >= 3) {
				return response()->json([
					'message'	=> 'You have reached the maximum number of accounts'
				], 404, [], JSON_NUMERIC_CHECK);
			} else {

				$account = self::createAccount( $request );

				if( isset( $account->original['error'] ) ) {
					return $account;
				}

				$newAccount = Helper::get( $server, 'GetAccount?login=' . $account->account )->json();

				$new = self::formatUserAccount($newAccount, $server);

				event(new NewDemoAccount($account, $request->password));

				return response()->json([
					'account'	=> $new,
					'message'	=> 'New ' . strtolower($type->name) . ' account successfully created'
				], 200, [], JSON_NUMERIC_CHECK);
			}
		} else {
			$groupsByType = AccountType::findOrFail($request->type)->groups;
			$group = $groupsByType->firstWhere('currency_id', $request->currency);
			$setting = Setting::where('name', 'Live requests')->first();

			$liveRequests = $setting != null ? filter_var($setting->value, FILTER_VALIDATE_BOOLEAN) : true;
			
			if($liveRequests) {
				$live = new LiveRequest;
				$live->user_id = $user->id;
				$live->type_id = $request->type;
				$live->group_id = $group->id;
				$live->currency_id = $request->currency;
				$live->leverage_id = $request->leverage;
				$live->password = Helper::encrypt($request->password);
				$live->status = 'Pending';
				$live->save();

				if( $user->liveAccounts->count() >= 1 ) {
					event(new AdditionalLiveAccountRequest( $live ));
				} else {
					event(new LiveAccountRequest( $live ));
				}
		

				$message = 'New ' . strtolower($type->name) . ' account request successfully submitted';
			} else {
		        $new = new Request;
		        $new->user = $user->id;
		        $new->password = $request->password;
		        $new->server_id = $server->id;
		        //$new->type = $request->type;
		        $new->group = $group->id;
		        $new->leverage = $request->leverage;

		        $account = self::createAccount($new);

				if( isset( $account->original['error'] ) ) {
					return $account;
				}

				$newAccount = Helper::get( $server, 'GetAccount?login=' . $account->account )->json();

				$formattedAccount = self::formatUserAccount($newAccount, $server);

                event(new NewLiveAccount( $newAccount, $new->password ));

				$message = 'New ' . strtolower($type->name) . ' account successfully created';
			}

			return response()->json([
				'account'	=> $formattedAccount ?? '',
				'message'	=> $message
			], 200, [], JSON_NUMERIC_CHECK);
		}
	}

	public static function createUserFromAccount( $account ) {
		$user = new User;
		$name = explode(' ', $account['Name']);
		$address = explode(',', $account['Address']);
		$user->firstname = $name[0];
		if(array_key_exists(1, $name)) {
			$user->lastname = $name[1];
		} else {
			$user->lastname = '';
		}
		$user->email = $account['Email'];
		$user->phone = $account['Phone'];
		$user->address = $address[0] ?? '';
		$user->city = $address[1] ?? '';
		$user->country = $address[2] ?? '';
		$user->zipcode = $address[3] ?? '';
		$currency = Currency::where('code', $account['Currency'])->first();
		$leverage = Leverage::where('leverage', $account['Leverage'])->first();

		$user->currency = $currency ? $currency->id : 1;
		$user->leverage = $leverage ? $leverage->id : 1;
		$user->password = Hash::make(Str::random(8));
		$user->save();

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

		return $user;
	}

	public static function createAccount(Request $request) // server_id, type
	{
		if ( $request->user ) {
			$user = User::findOrFail($request->user);
		} else {
			$user = Auth::user();
		}

		if ( $request->serverID ) {
			$server = Server::find($request->serverID);
		}

		if( $request->group ) {
			$group = Group::find($request->group);
		}

		if ( $request->type ) {
			$accountType = AccountType::find($request->type);
			$server = Server::find($accountType->server->id);
		} else {
			$group = Group::find($request->group);
			$accountType = $group->accountTypes->first();
		}

		if(!isset($group)) {
			$group = $accountType->groups->where('currency_id', $user->currency)->first();
		}

		//Log::info($accountType);

		$leverage = Leverage::find($request->leverage ? $request->leverage : $user->leverage)->leverage;

		$payload = [
			'Group'		=> $group->name,
			'Name'		=> $user->firstname . ' ' . $user->lastname,
			'Password'	=> $request->password,
			'Email'		=> $user->email,
			'Leverage'	=> $leverage,
		];

		$payload['Country']	= $user->country ? $user->country : '';
		$payload['City']	= $user->city ? $user->city : '';
		$payload['State']	= $user->state ? $user->state : '';
		$payload['Zipcode']	= $user->zipcode ? $user->zipcode : '';
		$payload['Address']	= $user->address ? $user->address : '';
		$payload['Phone']	= $user->phone ? $user->phone : '';
		$payload['Deposit']	= $request->Balance ?? 0;
		$new = Helper::post($server, 'CreateAccount', $payload);
		
		if( isset( $new['error'] ) ) {
			return $new;
		} else {
			$new = $new->json();
		}

		if( is_object( $new ) ) {
			$accountId = $new->Id;
		} elseif( is_array( $new )) {
			if(array_key_exists('Id', $new)) {
				$accountId = $new['Id'];
			} else {
				return $new;
			}
		} else {
			Log::warning($new);
		}

		$account = new Account;
		$account->account = $accountId;
		$account->user_id = $user->id;
		$account->server_id = $server->id;
		$account->group_id = $group->id;
		$account->type_id = $accountType->id;
		$account->save();

		return $account;
	}

	public static function formatUserAccount($response, $server) {

		$result['serverID'] = $server;

		$default = Currency::find(1);
		
		if( is_object( $response ) ) {
			$response = $response->json();
			$result['id'] = $response->Id;
			$result['group'] = Group::where('name', $response->GroupName)->first();

			$type = AccountType::whereHas('groups', function ($query) use ($result) {
				$query->where('group_id', $result['group']);
			})->get();

			$account = Account::withTrashed()->where('account', $response->Id)->first();

			if( $response->Leverage !== null ) {
				$leverage = Leverage::where('leverage', $response->Leverage)->first();
				$result['Leverage'] = $leverage;
				$result['leverage'] = [ 'id' => $leverage->id, 'name' => $leverage->leverage ];
			}
			if( $response->Сurrency !== null ) {
				$currency = Currency::where('code', $response->Сurrency)->first();
				$current = $currency ? $currency : $default;
			} elseif ( $response->Currency !== null ) {
				$currency = Currency::where('code', $response->Currency)->first();
				$current = $currency ? $currency : $default;
			} else {
				$current = $default;
			}
			$result['currency'] = [ 'id' => $current->id, 'name' => $current->code ];
			$result['Type'] = $type ? $type : '';
		} else {
			$result['id'] = $response['Id'];
			$result['group'] = Group::where('name', $response['GroupName'])->first();
			$account = Account::withTrashed()->where('account', $response['Id'])->first();
			$type = AccountType::whereHas('groups', function($query) use($result){
				$query->where('id',  $result['group']['id']);
	  		})->first();

			if(array_key_exists('Leverage', $response)) {
				$leverage = Leverage::where('leverage', $response['Leverage'])->first();
				if($leverage) {
					$result['Leverage'] = $leverage;
					$result['leverage'] = [ 'id' => $leverage->id, 'name' => $leverage->leverage ];
				}
			}

			if(array_key_exists('Сurrency', $response)) {
				$currency = Currency::where('code', $response['Сurrency'])->first();
				$current = $currency ? $currency : $default;
			} elseif (array_key_exists('Currency', $response)) {
				$currency = Currency::where('code', $response['Currency'])->first();
				$current = $currency ? $currency : $default;
			} else {
				$current = $default;
			}
			$result['currency'] = [ 'id' => $current->id, 'name' => $current->code ];
			$result['Type'] = $type ? $type : '';
		}

		$user = User::withTrashed()->find($account->user_id);

		$result['user']	= [ 'id' => $user->id, 'name' => $user->firstname . ' ' . $user->lastname ];
		if( strpos($result['group'], 'emo') ) $result['IsDemo'] = true;
		if( !array_key_exists('RegistrationTime', $result) ) $result['RegistrationTime'] = $account->created_at;

		if(array_key_exists('StackTrace', $response)) {
			return response()->json([ 'error' => [ 'message' => $response['Message']  ] ], 200);
		}
		if($server->webtrader != null) $result['webtrader'] = true;

		return array_merge( $response, $result );
	}
}

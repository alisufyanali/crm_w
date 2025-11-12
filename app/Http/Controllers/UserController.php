<?php

namespace App\Http\Controllers;

use Auth;
use App\Helper\Helper;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use App\Models\User;
use App\Models\Account;
use App\Models\Group;
use App\Models\AccountType;
use App\Models\Role;
use App\Models\Permission;
use App\Models\Product;
use App\Models\Profile;
use App\Models\Promo;
use App\Models\Currency;
use App\Models\Leverage;
use App\Models\Ticket;
use App\Models\Server;
use App\Models\AffiliateRequest;
use App\Providers\RouteServiceProvider;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Client\ConnectionException;

use Carbon\Carbon;

use Event;
use App\Events\NewDemoAccount;
use App\Events\PartnerApprove;
use App\Events\UserDataFilled;
use App\Events\UserEmailChanged;
use App\Events\UserBaseCurrencyChanged;
use App\Events\UserDeleted;
use Illuminate\Auth\Events\Verified;

class UserController extends Controller
{
	public function index (Request $request)
	{
		$users = User::all();
		if( $request->graveyard ) {
			$users = User::onlyTrashed()->get();
		}

		foreach ($users as $user) {
			$user = self::fastFormatUser($user);
		}

		return response()->json($users, 200);
	}

	public function getUser (Request $request)
	{
		if( $request->user_id ) {
			$user = User::find($request->user_id);
		} else {
			$user = Auth::user();
		}

		$user = self::formatUser($user);

		return response()->json($user, 200);
	}

	public function loginDirect(Request $request)
	{
		$request->validate([
			'account' => 'required',
		]);

		//$referer = $request->referer;
		/*$webtrader = Server::all()->map( function ($value) {
			if($value->webtrader !== '') {
				$url = parse_url($value->webtrader);
		        return $url['scheme'] . '://' . $url['host'] . '/';
		    }
	    })->reject(function ($name) {
		    return empty($name);
		})->toArray();*/

		$servers = Server::all();

	   	$account = $request->account;

	   	$exist = Account::where('account', $account)->first();

	   	if($exist === null) {
	   		foreach ($servers as $server) {
		   		try {
			   		$acc = Helper::get( $server, 'GetAccount?login=' . $account );
			   		if(gettype($acc) == 'object') {
			   			$newAcc = $acc->json();
				   		if($newAcc['Email'] !== '') {
				   			$user = User::where('email', $newAcc['Email'])->first();
				   			if($user == null) $user = AccountController::createUserFromAccount($newAcc);
				   			$group = Group::where('name', $newAcc['GroupName'])->first();
							Log::info($user);
				   			$new = new Account;
							$new->account = $newAcc['Id'];
							$new->user_id = $user->id;
							$new->server_id = $server->id;
							$new->group_id = $group->id;
							$new->save();
						} else {
			   				$error = [
			   					'message' => "Please add email address to your MT account"
			   				];
							return response()->json($error, 404, [], JSON_NUMERIC_CHECK);
						}
			   		}
			   	} catch (ConnectionException $e) {
			   		Log::warning($e);
			   	}
		   	}
	   	} else {
			$user = Auth::loginUsingId($exist->user_id);
			$user->generateToken();
		}

	   	if(!$user) {
	   		$user = Auth::loginUsingId($user->id);
	   		$user->generateToken();
	   	}
		
		$user = User::find($user->id);
		$user = self::formatUser($user);

		return response()->json($user, 200, [], JSON_NUMERIC_CHECK);


/*
		if(in_array($referer, $webtrader)) {
			// Login
		} else {
			// return redirect()->guest('login');
			//return response()->json([ 'message' => 'Not authorized' ], 401);
		}*/
	}

	public function setType(Request $request)
	{
		$request->validate([
			'id'	=> 'required|numeric',
			'type'	=> 'required|string'
		]);

		$user = User::find($request->id);
		$accountType = AccountType::where('name', $request->type )->first();
		$user->types()->associate($accountType);

		if( $request->type === 'Demo' ) {
			$password = Str::random(10);
			// Make request object
			$demo = new Request;
			$demo->setMethod('POST');
			$demo->request->add([
				'type' => $accountType->id,
				'leverage' => 1,
				'password' => $password,
			]);
			
			$account = AccountController::createAccount($demo);
			
			Event::dispatch(new NewDemoAccount($account, $password));

			$server = Server::find($account->server_id)->first();

			$result = [
				'webtrader'	=> $server->webtrader,
				'account'	=> $account->account,
				'password'	=> $password
			];

			return response()->json($result, 200);
		}
	}

	public static function formatUser($user) {
		$roles = $user->roles()->get();
		$permissions = $user->permissions()->get();
		
		if ( !!$user->avatar) {
			$user['avatar'] = url($user->avatar);
		} else {
			$user['avatar'] = null;
		}
		/*
		$user['accounts'] = $user->accounts()->where('server_id', '!=', 1)->get();
		$user['products'] = $user->products;
		$user['promos'] = $user->promos;*/
		$user['roles'] = $roles->map ( function ( $item ) { return $item[ 'slug' ]; });
		$user['permissions'] = $permissions->reduce (function ($carry, $item) {
			$carry[ $item['slug'] ] = $item['level'];
			return $carry;
		}, [] );
		
		$user['type'] = $user->types;
		
	 	$user['countries'] =  [ 'id' => $user->country, 'name' => \Countries::getOne($user->country, $user['locale'] ?? 'en') ];
		
		$user['name'] = $user->firstname . ' ' . $user->lastname . ' (' . $user->email . ')';
		$user['activity'] = AccountController::getActivity($user->id);
		if( array_key_exists( 'support', $user['permissions'] ) && $user['permissions']['support'] > 1 ) {
			$user['unread_tickets'] = Ticket::where('admin_read_at', null)->count();
		} else {
			$user['unread_tickets'] = Ticket::where('user_id', $user->id)->where('read_at', null)->count();
		}

		$user->load([
			'accounts',
			'currencies',
			'affiliateAccounts',
			'bonus_histories',
			'products',
			'promos',
			'referrals',
			'refer'
		]);

		return $user;
	}

	public static function fastFormatUser($user) {
		$country = \Countries::getOne( ( $user->country && $user->country !== '' ) ? $user->country : 'US', $user['locale'] ?? 'en');
		$user['products'] = $user->products()->get();
		$user['referred_by'] = $user->referred_by()->get()->count();
		$user['leverage'] = Leverage::find( $user['leverage'] ) ?? null;
		$user['type'] = $user->types;
		$user['currency'] = $user->currencies;
	 	$user['country'] = [ 'id' => $user->country, 'name' => $country ];
		$user['name'] = $user->firstname . ' ' . $user->lastname . ' (' . $user->email . ')';

		return $user;
	}

	public function getPartners()
	{

		$partners = User::all()->filter(function($user) {
			if( count( $user->roles ) > 0 ) return $user->roles[0]->slug === 'partner';
		})->values()->all();

		$affiliate = User::all()->filter(function($user) {
			if( count( $user->roles ) > 0 ) return $user->roles[0]->slug === 'affiliate';
		})->values()->all();

		return response()->json(array_merge($partners, $affiliate), 200);
		
	}


	public function getPartnerRequests()
	{

		$partnerRequests = AffiliateRequest::where('status', 'Pending')->get();

		foreach ($partnerRequests as $request) {
			$request = self::formatAffiliate($request);
		}
		return response()->json($partnerRequests, 200);
	}

	public static function formatAffiliate($request)
	{
		$request['currency'] = Currency::findOrFail( $request['currency_id'] );
		$request['user'] = User::findOrFail( $request['user_id'] );
		if ( $request['has_office'] === '1' ) {
			$request['has_office'] = 'Yes';
		} else {
			$request['has_office'] = 'No';
		}
		if ( $request['other_broker'] === '1' ) {
			$request['other_broker'] = 'Yes';
		} else {
			$request['other_broker'] = 'No';
		}
		if ( $request['website'] === '1' ) {
			$request['website'] = 'Yes';
		} else {
			$request['website'] = 'No';
		}
		return $request;
	}

	public function roles()
	{

		$roles = Role::all();

		foreach($roles as $role) $role->permissions;

		return response()->json($roles, 200);

	}

	public function permissions()
	{
		$permissions = Permission::all();

		return response()->json($permissions, 200);
	}


	public function settings()
	{
		$roles = Role::all();

		$permissions = Permission::all();

		$settings = [ 'roles' => $roles, 'permissions' => $permissions ];

		return response()->json($settings, 200);
	}

	public function editSettings(Request $request)
	{
		$request->validate([
			'bank_account'	=> 'nullable',
			'swift'			=> 'nullable',
			'iban'			=> 'nullable',
			'neteller'		=> 'nullable|email',
			'skrill'		=> 'nullable|email',
		]);

		$user = Auth::user();
		$user->bank_account = $request->bank_account;
		$user->swift		= $request->swift;
		$user->iban			= $request->iban;
		$user->neteller		= $request->neteller;
		$user->skrill		= $request->skrill;
		$user->save();

		return response()->json([
			'message' => 'Your withdrawal preferences successfully saved'
		], 200);
	}

	public function addPermission(Request $request)
	{
		$current = Auth::user();

		if( $current->hasPermission('manage-users') ) {

			$user = $request->user_id;

			$permission = Permission::find($request->permission_id);

			$user->givePermissionsTo($permission->slug);

		}
	}

	public function removePermission(Request $request)
	{
		$current = Auth::user();
		
		if( $current->hasPermission('manage-users') ) {

			$user = $request->user_id;

			$permission = Permission::find($request->permission_id);

			$user->deletePermissions($permission->slug);

		}
	}

	public function editAffiliateRequest(Request $request)
	{
		$request->validate([
			'id'		=> 'required|numeric',
			'status'	=> 'required|string'
		]);

		$affiliate = AffiliateRequest::findOrFail($request->id);
		$user = User::findOrFail($affiliate->user_id);

		if( $affiliate->partner_type === 'affiliate' ) {
			$type = 'Affiliate';
		} else {
			$type = 'Introducing Broker';
		}

		if ($request->status === 'Approved') {

			if ($affiliate->partner_type === 'partner') {
				$partnerRole = Role::where('slug', 'partner')->first();
				$partnerPermissions = $partnerRole->permissions;
				$user->roles()->sync( $partnerRole );
				$user->permissions()->sync( $partnerPermissions );
			} else {
				$affiliateRole = Role::where('slug', 'affiliate')->first();
				$affiliatePermissions = $affiliateRole->permissions;
				$user->roles()->sync( $affiliateRole );
				$user->permissions()->sync( $affiliatePermissions );
			}

			Event::dispatch(new PartnerApprove($user, $type));

			$affiliate->status = $request->status;
			$affiliate->save();

			return response()->json([
				'request'	=> self::formatAffiliate($affiliate),
				'message'	=> $user->firstname . ' ' . $user->lastname . ' becomes a ' . $affiliate->partner_type
			], 200);
		} else {
			$traderRole = Role::where('slug', 'trader')->first();
			$traderPermissions = $traderRole->permissions;
			$user->roles()->sync( $traderRole );
			$user->permissions()->sync( $traderPermissions );

			$affiliate->status = $request->status;
			$affiliate->save();

			return response()->json([
				'request'	=> self::formatAffiliate($affiliate),
				'message' => $user->firstname . ' ' . $user->lastname .
				' affiliate request ' . $request->status
			], 200);
		}
	}

	public function affiliateRequest(Request $request)
	{
		$request->validate([
			'work_industry'		=> 'required|string',
			'average_deposit'	=> 'required|numeric',
			'has_office'		=> 'required|numeric',
			'other_broker'		=> 'required|numeric',
			'clients'			=> 'required|string',
			'volume'			=> 'required|string',
			'website'			=> 'required|numeric',
			'partner_type'		=> 'required|string',
			'currency_id'		=> 'required|numeric',
			'status'			=> 'string'
		]);

		$user = Auth::user();

		$exist = AffiliateRequest::where('user_id', $user->id)->first();

		if (!$exist) {

			$new = new AffiliateRequest;
			$new->work_industry = $request->work_industry;
			$new->average_deposit = $request->average_deposit;
			$new->has_office = $request->has_office;
			$new->other_broker = $request->other_broker;
			$new->clients = $request->clients;
			$new->volume = $request->volume;
			$new->website = $request->website;
			$new->partner_type = $request->partner_type;
			$new->user()->associate($user->id);
			$new->currency()->associate($request->currency_id);
			$new->status = 'Pending';
			$new->save();

			return response()->json([
				'message'	=> 'Your request submitted successfully'
			], 200);
		} else {
			return response()->json([
				'error'		=> 'Error',
				'message'	=> 'Your partner request already submitted'
			], 200);
		}
	}


	public function editUser (Request $request)
	{
		$user = Auth::user();

		$request->validate([
			'firstname'	=> 'required|string',
			'lastname'	=> 'required|string',
			'birthday'	=> 'required|string',
			'phone'		=> 'required',
			'whatsapp'	=> 'required',
			'address'	=> 'required',
			'city'		=> 'required',
			'state'		=> 'required',
			'zipcode'	=> 'required|numeric',
			'country'	=> 'required',
			'currency'	=> 'required',
			'leverage'	=> 'required|numeric',
			'products'	=> 'required',
			'promocode'	=> 'nullable|string'
		]);
		$user->firstname= $request->firstname;
		$user->lastname	= $request->lastname;
		$user->birthday = Carbon::parse( $request->birthday );
		$user->phone	= preg_replace('/\D+/', '', $request->phone);
		$user->whatsapp = $request->whatsapp;
		$user->address  = $request->address;
		$user->city		= $request->city;
		$user->state	= $request->state;
		$user->zipcode	= $request->zipcode;
		$user->country	= $request->country['id'];
		$user->currency = $request->currency;
		$user->leverage = $request->leverage;
		$user->status	= 'Pending';

		if($request->promocode) {
			$promo = Promo::where('code', $request->promocode)->first();
			if($promo) {
				$user->referred_by = $promo->user_id;
			}
		}

		$user->products()->sync($request->products);
		
		$user->types()->associate( AccountType::find($request->type) );
		$user->currencies()->associate( Currency::find($request->currency) );

		$user->save();

		if( $user->verified_at === null ) {
			event(new UserDataFilled($user));
		}
		/*
		$roles = $user->roles()->get();
		$permissions = $user->permissions()->get();
		
		$user['roles'] = $roles->map (function ( $item ) {
			return $item[ 'slug' ];
		});
		$user['permissions'] = $permissions->map( function ( $item ) {
			return $item[ 'name' ] . ', ';
		});
		*/
		$message = 'Your information has been saved, please proceed to upload your documents.';

		$user = self::formatUser($user);

		return response()->json( [
            'item'      => $user,
            'message'   => $message
        ], 200, [], JSON_NUMERIC_CHECK);
	}

	public function getCurrencies ( Request $request )
	{

		$currencies = Currency::all();

		return response()->json($currencies, 200);

	}

	/**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\User  $user
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, User $user)
	{
		$fields = $request->only($user->getFillable());
		if(!!$request->password && $request->password !== '') $user->password = Hash::make($request->password);

		if( $request->email && $request->email !== $user->email ) {
			event( new UserEmailChanged( $user, $user->email ) );
		}
		if( $request->currency && $request->currency !== $user->currency ) event( new UserBaseCurrencyChanged( $user ) );
		
		$user->fill($fields);
		$user->save();

		$user = self::formatUser($user);

		return response()->json( [
			'message'   => 'User updated successfully',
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

		event( new UserDeleted( $user ) );

		$user->accounts()->delete();

		User::destroy($id);

        return response()->json( [
            'message'   => 'User deleted successfully',
        ], 200);
    }

	public function restore($id)
	{
		$user = User::withTrashed()->find($id);
		$user->restore();

		return response()->json( [
            'message'   => 'User restored successfully',
        ], 200);
	}

	public function verifyEmail( Request $request )
	{
		$user = auth()->user();

		if( $user->email === $request->email ) {
			$message =  'Verification email was sent';
			$user = self::formatUser($user);
			
			$user->sendEmailVerificationNotification();

			return response()->json( [
				'message'   => $message,
				'item'      => $user
			], 200);
		} else {
			$exist = User::where('email', $request->email)->first();
			if( $exist ) {
				return response()->json( [
					'message'   => 'Email is used by another user',
					'error'     => true
				], 409 );
			} else {
				$user->email = $request->email;
				$user->save();
				$user = self::formatUser($user);

				$user->sendEmailVerificationNotification();
				
				return response()->json( [
					'message'   => 'Email was changed, verification email was sent',
					'item'      => $user
				], 200);
			}
		}
	}

}

<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

// Routes without auth

Route::post('/login', 'Auth\LoginController@login')->name('login');
Route::post('/register', 'Auth\RegisterController@register')->name('register');
Route::post('/logout', 'Auth\LoginController@logout')->name('logout');

Route::post('/loginDirect', 'UserController@loginDirect');

// Leads
Route::resources([
	'leads'	=> 'LeadsController',
]);


Route::get('/lead/status', 'LeadStatusesController@index');
Route::get('/lead/deposit', 'LeadsController@deposit');

// Password routes
Route::post('/password/email', 'Auth\ForgotPasswordController@create');
Route::post('/password/token', 'Auth\ForgotPasswordController@find');
Route::post('/password/reset', 'Auth\ForgotPasswordController@reset');
// Common
Route::get('/status/check', 'CommonController@status');
Route::get('/lang/{lng}', 'CommonController@language');
Route::get('/countries', 'CommonController@countries');
Route::get('/currencyTypes', 'CurrencyController@getTypes');
Route::get('/digitalCurrencies', 'DigitalCurrencyController@index');
Route::get('/getInitSettings', 'CommonController@initSettings');
Route::get('/promo/check', 'PromoController@check');
Route::get('/promo/register', 'PromoController@registerPromo');
Route::get('/faqs', 'FaqController@index');
//Route::post('/psp/deposit', 'PSPController@webhook');


Route::group(['middleware' => 'psp'], function() {
    Route::post('/psp/deposit', 'DepositController@store');
    Route::patch('/psp/deposit/{id}', 'DepositController@update');
});

Route::middleware('auth:api')->group(function () {
	Route::get('/transfers', 'TransactionController@transfers');
	Route::get('/servers', 'ServerController@index');
	Route::get('/downloads', 'DownloadController@index');
	Route::get('/products', 'ProductController@index');
	Route::get('/whitelabels', 'WhitelabelController@index');
	Route::get('/roles', 'UserController@roles');
	Route::get('/permissions', 'UserController@permissions');
	Route::get('/groupTypes', 'GroupController@types');
	// Trading accounts
	Route::get('/user/accounts', 'AccountController@getUserAccounts');
	Route::get('/user/{id}/deposits', 'DepositController@showUserDeposits');
	Route::get('/account/{id}/deposits', 'DepositController@show');
	Route::get('/account/{id}/withdrawals', 'WithdrawalController@show');
	Route::get('/account/transfers', 'TransactionController@getAccountTransfers');
	Route::get('/account/history', 'AccountController@getTradeHistory');
	Route::post('/account/refill', 'TransactionController@refillDemoAccount');
	Route::post('/account/reset', 'AccountController@resetAccountPassword');
	Route::post('/account/leverage', 'AccountController@changeAccountLeverage');
	Route::post('/account/request', 'AccountController@requestNewAccount');
	Route::post('/withdrawal', 'WithdrawalController@store');
	Route::delete('/withdrawal/{id}', 'WithdrawalController@destroy');
	Route::post('/transfer', 'TransactionController@transferFunds');
	Route::post('/account/password/change', 'AccountController@changeAccountPassword');
	Route::post('/email/invite', 'PromoController@sendInvites');
	Route::post('/email/verify', 'UserController@verifyEmail');

	Route::get('/webtrader', 'AccountController@goWebtrader');
	// Support tickets
	Route::get('/ticket/unread', 'TicketController@getUnreadTickets');
	Route::post('/ticket/comment', 'TicketController@comment');
	// User settings, passwords	
    Route::get('/getUser', 'UserController@getUser');
	Route::post('/editUser', 'UserController@editUser');
	Route::post('/user/password/change', 'Auth\ResetPasswordController@reset');
	Route::post('/partner/join', 'UserController@affiliateRequest');
	Route::post('/partner/edit', 'UserController@editAffiliateRequest');
	Route::post('/editSettings', 'UserController@editSettings');
	Route::post('/setType', 'UserController@setType');
	// User uploads
	Route::get('/upload', 'UploadController@index');
	Route::get('/upload/secure', 'UploadController@secure');
	Route::post('/upload', 'UploadController@store');
	Route::delete('/upload/{id}', 'UploadController@destroy');
	Route::resources([
		'products'			=> 'ProductController',
		'whitelabels'		=> 'WhitelabelController',
		'servers'			=> 'ServerController',
		'groups'			=> 'GroupController',
		'downloads'			=> 'DownloadController',
		'accountTypes'		=> 'AccountTypeController',
		'deposits'			=> 'DepositController',
		'faqs'				=> 'FaqController',
		'currency'			=> 'CurrencyController',
		'wallet'			=> 'WalletController',
		'ticket'			=> 'TicketController',
	]);
	

	Route::group(['middleware' => 'role:partner,affiliate,manager,admin'], function() {
		Route::get('/getSummary', 'AffiliateAccountController@getSummary');
		Route::get('/getCommissions', 'AffiliateAccountController@getCommissions');
		Route::get('/getAccountCommissions', 'AffiliateAccountController@getAccountCommissions');
		Route::get('/getSymbolsCommissions', 'AffiliateAccountController@getSymbolsCommissions');
		Route::get('/getAccounts', 'AffiliateAccountController@getManagerAccounts');

		Route::get('/getLatestTrades', 'AffiliateAccountController@getLatestTrades');
		Route::get('/getProfitsCommissions', 'AffiliateAccountController@getProfitsCommissions');
		Route::get('/getDepositsCommissions', 'AffiliateAccountController@getDepositsCommissions');
		Route::resources([
			'promo'				=> 'PromoController',
			'commissionGroups' 	=> 'AffiliateGroupController',
			'affiliateAccounts' => 'AffiliateAccountController',
		]);
	});

	Route::group(['middleware' => 'role:manager,admin'], function() {
		Route::get('/deposits', 'DepositController@index');
		Route::get('/getUserStats', 'ManagerController@getUserStats');
	    Route::get('/getUsers', 'UserController@getUsers');
		Route::get('/getPartners', 'UserController@getPartners');
		Route::get('/getPartnersBonus', 'PromoController@getPartnersBonus');
		Route::get('/getAffliates', 'UserController@getAffliates');
		Route::get('/getPartnerRequests', 'UserController@getPartnerRequests');
		Route::get('/getAccountTypeSettings', 'AccountController@getAccountTypeSettings');
		Route::get('/getGroups', 'GroupController@getGroups');
		Route::get('/user/{id}/download', 'ManagerController@download');
		Route::post('/addPermission', 'UserController@addPermission');
		Route::post('/removePermission', 'UserController@removePermission');
		Route::post('/createServer', 'ServerController@createServer');
		Route::post('/createFAQ', 'FaqController@createFAQ');
		Route::post('/editUserStatus', 'ManagerController@editUserStatus');
		Route::patch('/upload', 'UploadController@update');
		Route::patch('/ticket/status', 'TicketController@update');
		Route::resources([
			'accounts'				=> 'AccountController',
			'leverage'				=> 'LeverageController',
			'currencies'			=> 'CurrencyController',
			'blockedCountries'		=> 'BlockedCountryController',
			'whitelistIps'			=> 'WhitelistIpController',
			'users'					=> 'UserController',
			'userRequests'			=> 'UserRequestController',
			'emailTemplates'		=> 'EmailTemplateController',
			'leverageRequests'		=> 'LeverageRequestController',
			'liveRequests'			=> 'LiveRequestController',
			'commissionGroups' 		=> 'AffiliateGroupController',
			'lead/sources'			=> 'LeadSourcesController',
			'user/{id}/notes'   	=> 'NotesController',
			'user/{id}/referrals'	=> 'ReferralController',
			'withdrawals'			=> 'WithdrawalController',
		]);
		Route::resource('lead/status', 'LeadStatusesController')->except(['index']);
	});
	Route::group(['middleware' => 'role:admin'], function() {
		Route::post('/account/import', 'AccountController@importAccounts');
		Route::resources([
			'settings'				=> 'SettingController',
			'roles'					=> 'RoleController',
			'permissions'			=> 'PermissionController'
		]);
		Route::get('/deleted/accounts', 'ManagerController@deletedAccounts');
		Route::get('/deleted/users', 'ManagerController@deletedUsers');
		Route::post('/deleted/users/{id}/restore', 'UserController@restore');
		Route::post('/email/test', 'EmailTemplateController@emailTest');
		// Route::get('/getAccounts', 'AccountController@index');
		// Route::post('/addPermission', 'UserController@addPermission');
		// Route::post('/removePermission', 'UserController@removePermission');
		// Route::post('/createServer', 'ServerController@createServer');
	});
});
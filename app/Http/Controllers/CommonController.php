<?php

namespace App\Http\Controllers;

use Auth;
use App\Helper\Helper;
use App\Models\Leverage;
use App\Models\Currency;
use App\Models\Server;
use App\Models\User;
use App\Models\Product;
use App\Models\Group;
use App\Models\AffiliateGroup;
use App\Models\Promo;
use App\Models\Role;
use App\Models\Account;
use App\Models\AccountType;
use App\Models\Setting;
use App\Models\BlockedCountry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Log;


class CommonController extends Controller
{
	public function status ()
	{
		return response()->json('', 200);
	}

	public function language ( $lng )
	{
		$file = storage_path('app/locales/' . explode('-', $lng)[0] . '/translation.json');

		$headers = [
			'Content-Type' => 'application/json',
		];

		return response()->file($file, $headers);
	}

	public function countries ()
	{
		$countries = [];
		$blockedCountries = BlockedCountry::all();
		foreach (\Countries::getList('en', 'php') as $value => $label ) {
			if( $blockedCountries->doesntContain( $value ) ) array_push($countries, [ 'id' => $value, 'name' => $label ]);
		}

		return response()->json($countries, 200);
		//return response()->json(\Countries::getList('en'), 200);
	}

	public function initSettings ()
	{
		$disclaimer = Setting::where('name', 'Disclaimer')->firstOrFail();
		$company = Setting::where('name', 'Company')->firstOrFail();
		$psp = Setting::where('name', 'PayPro server')->firstOrFail();
		$wl = Setting::where('name', 'PayPro whitelabel id')->firstOrFail();
		$liveRequests = Setting::where('name', 'Live requests')->first();
		$phone = Setting::where('name', 'Phone on register')->first();
		$minDeposit = Setting::where('name', 'Minimum deposit')->first();
		$minWithdrawal = Setting::where('name', 'PayPro min withdrawal')->first();
		$terms = Setting::where('name', 'Terms')->first();
		$privacy = Setting::where('name', 'Privacy')->first();
		$blockedCountries = BlockedCountry::all();
        $prefCountry = geoip()->getLocation()->iso_code;

		$leverages = [];
		foreach (Leverage::all() as $leverage) {
			array_push($leverages, [ 'label' => '1:' . $leverage->leverage, 'value' => $leverage->id ]);
		}
		$currencies = [];
		foreach (Currency::where('type', 'fiat')->get() as $currency) {
			array_push($currencies, [ 'label' => $currency->code, 'value' => $currency->id ]);
		}
		$countries = [];
		foreach (\Countries::getList('en', 'php') as $value => $label ) {
			if( $blockedCountries->doesntContain( 'code', $value ) ) array_push($countries, [ 'label' => $label, 'value' => $value ]);
		}
		$accountTypes = [];
		foreach (AccountType::all() as $accountType) {
			array_push($accountTypes, [ 'label' => $accountType->name, 'value' => $accountType->id ]);
		}
		$products = [];
		foreach (Product::all() as $product) {
			array_push($products, [ 'label' => $product->name, 'value' => $product->id ]);
		}
		$servers = [];
		foreach (Server::all() as $server) {
			array_push($servers, [ 'label' => $server->name, 'value' => $server->id ]);
		}
		$affiliateGroups = [];
		foreach (AffiliateGroup::all() as $group) {
			array_push($affiliateGroups, [ 'label' => $group->name, 'value' => $group->id ]);
		}

		$languages = [
			'ar' => 'Arabic',
			'de' => 'German',
			'en' => 'English',
			'es' => 'Spanish',
			'fr' => 'French',
			'id' => 'Indonesian',
			'it' => 'Italian',
			'ja' => 'Japanese',
			'ko' => 'Korean',
			'pt' => 'Portuguese',
			'ru' => 'Russian',
			'tr' => 'Turkish',
			'zh_CN' => 'Chinese'
		];

		return response()->json([
			'company'		=> $company,
			'disclaimer'	=> $disclaimer,
			'psp'			=> $psp,
			'psp_id'		=> $wl,
			'languages'		=> $languages,
			'country'		=> $prefCountry,
			'minDeposit'	=> $minDeposit,
			'minWithdrawal'	=> $minWithdrawal,
			'portal'		=> [
				'phone'		=> filter_var($phone->value, FILTER_VALIDATE_BOOLEAN) ?? true,
				'requests'	=> filter_var($liveRequests->value, FILTER_VALIDATE_BOOLEAN) ?? true
			],
			'links'			=> [
				'terms'		=> $terms->value,
				'privacy'	=> $privacy->value
			],
			'forms'			=> [
				'products'		=> $products,
				'leverage'		=> $leverages,
				'currency'		=> $currencies,
				'country'		=> $countries,
				'accountType'	=> $accountTypes,
				'servers'		=> $servers,
				'affiliateGroups' => $affiliateGroups,
			]
		], 200);
	}
}

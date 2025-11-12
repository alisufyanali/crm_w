<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $company = new Setting;
        $company->name = 'Company';
        $company->value = 'Spot Options Trading';
        $company->description = 'Company name';
        $company->save();

        $disclaimer = new Setting;
        $disclaimer->name = 'Disclaimer';
        $disclaimer->value = "The Financial Products offered by Spot Options Trading include Contracts for Difference ('CFDs') and other complex financial products. Trading CFDs carries a high level of risk, as a result, CFDs may not be suitable for all investors because it is possible to lose all of your invested capital. You should never invest money that you cannot afford to lose. Before trading in the complex financial products offered, please ensure to understand the risks involved.";
        $disclaimer->description = 'Disclaimer text on bottom of the page';
        $disclaimer->save();

        $company = new Setting;
        $company->name = 'Entry bonus';
        $company->value = 10;
        $company->description = 'Referral bonus, $';
        $company->save();

        $company = new Setting;
        $company->name = 'Referral percent';
        $company->value = 3;
        $company->description = 'Referral bonus, %';
        $company->save();

    	$depositServer = new Setting;
    	$depositServer->name = 'PayPro server';
    	$depositServer->value = 'https://psp.tradetoolsfx.com';
    	$depositServer->description = 'PayPro server address';
    	$depositServer->save();

    	$serverId = new Setting;
    	$serverId->name = 'PayPro whitelabel id';
    	$serverId->value = 1;
    	$serverId->description = 'Your ID on Payment Processor server';
    	$serverId->save();

        $psptoken = new Setting;
        $psptoken->name = 'PayPro token';
        $psptoken->value = 'YOUR_TOKEN_HERE';
        $psptoken->description = 'PayPro token to access hooks';
        $psptoken->save();

    	$phone = new Setting;
    	$phone->name = 'Phone on register';
    	$phone->value = 'true';
    	$phone->description = 'Add phone input to register screen';
    	$phone->save();

        $liveRequest = new Setting;
        $liveRequest->name = 'Live requests';
        $liveRequest->value = 'true';
        $liveRequest->description = 'Add live requests for live accounts';
        $liveRequest->save();

        $popup = new Setting;
        $popup->name = 'Show Popup';
        $popup->value = 'true';
        $popup->description = 'Show popup on first login';
        $popup->save();

        $defaultType = new Setting;
        $defaultType->name = 'Default type';
        $defaultType->value = 'Demo';
        $defaultType->description = 'Default account type';
        $defaultType->save();

        $deposit = new Setting;
        $deposit->name = 'Minimum deposit';
        $deposit->value = '100';
        $deposit->description = 'Minimum deposit amout in all currencies';
        $deposit->save();

        $terms = new Setting;
        $deposit->name = 'Terms';
        $deposit->value = '/storage/Terms-and-conditions.pdf';
        $deposit->description = 'Terms and Conditions link';
        $deposit->save();
        
        $deposit = new Setting;
        $deposit->name = 'Privacy';
        $deposit->value = '/storage/Privacy-and-security.pdf';
        $deposit->description = 'Privacy Policy link';
        $deposit->save();
    }
}

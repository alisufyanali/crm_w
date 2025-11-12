<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DownloadSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        DB::table('downloads')->insert([
			'name' => 'MetaTrader 4',
			'category' => 'desktop-pc',
			'icon' => 'metatrader',
			'url' => 'https://www.clmforex.com/users/installer/CLMarketsMT4.Terminal.Setup.4.34.12.exe',
		]);

		/*DB::table('downloads')->insert([
			'name' => 'MetaTrader 5',
			'category' => 'desktop-pc',
			'icon' => 'metatrader',
			'url' => 'https://download.mql5.com/cdn/web/11955/mt4/clmarkets4setup.exe',
		]);*/

		DB::table('downloads')->insert([
			'name' => 'MetaTrader 4',
			'category' => 'desktop-mac',
			'icon' => 'metatrader',
			'url' => 'https://download.mql5.com/cdn/web/11955/mt4/clmarkets4setup.exe',
		]);

		/*DB::table('downloads')->insert([
			'name' => 'MetaTrader 5',
			'category' => 'desktop-mac',
			'icon' => 'metatrader',
			'url' => '',
		]);*/

		DB::table('downloads')->insert([
			'name' => 'Android',
			'category' => 'mobile',
			'icon' => 'googleplay',
			'url' => 'https://play.google.com/store/apps/details?id=net.metaquotes.metatrader4&hl=en',
		]);

		DB::table('downloads')->insert([
			'name' => 'iPhone',
			'category' => 'mobile',
			'icon' => 'appstore',
			'url' => 'https://apps.apple.com/us/app/metatrader-4-forex-trading/id496212596',
		]);


		/*DB::table('downloads')->insert([
			'name' => 'Plugin',
			'category' => 'plugins',
			'icon' => 'plugin',
			'url' => '',
		]);*/

    }
}

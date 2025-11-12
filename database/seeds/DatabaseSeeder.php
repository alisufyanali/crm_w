<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
	/**
	 * Seed the application's database.
	 *
	 * @return void
	 */
	public function run()
	{
		$this->call([
			ServerSeeder::class,
			ProductSeeder::class,
			CurrencySeeder::class,
			GroupSeeder::class,
			WhitelabelSeeder::class,
			LeverageSeeder::class,
			DownloadSeeder::class,
			UploadSeeder::class,
			PermissionSeeder::class,
			RoleSeeder::class,
			AccountTypeSeeder::class,
			UserSeeder::class,
			AccountSeeder::class,
			TransactionSeeder::class,
			TicketSeeder::class,
			MessageSeeder::class,
			FaqSeeder::class,
			SettingSeeder::class,
			MailTemplatesSeeder::class,
			AffiliateSeeder::class
		]);
	}
}

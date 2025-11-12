<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Account;
use App\Models\AccountType;
use Illuminate\Database\Seeder;

class AccountTypeSeeder extends Seeder
{
	/**
	 * Run the database seeds.
	 *
	 * @return void
	 */
	public function run()
	{
		$demo = new AccountType;
		$demo->name = 'Demo';
		$demo->server_id = 1;
		$demo->save();
		$demo->groups()->attach( 1 );
		
		$live = new AccountType;
		$live->name = 'Live';
		$live->server_id = 1;
		$live->save();
		$live->groups()->attach( 2 );
	}
}

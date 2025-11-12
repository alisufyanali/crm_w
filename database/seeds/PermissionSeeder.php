<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Permission;

class PermissionSeeder extends Seeder
{
	/**
	 * Run the database seeds.
	 *
	 * @return void
	 */
	public function run()
	{
		$levels = [ 'View', 'Edit', 'Delete' ];

		$partner = new Permission();
		$partner->name = 'Partner';
		$partner->slug = 'partner';
		$partner->level = 1;
		$partner->link = '/partner';
		$partner->save();

		$partner = new Permission();
		$partner->name = 'Confirmed Partner';
		$partner->slug = 'partner';
		$partner->level = 2;
		$partner->link = '/partner';
		$partner->save();
		
		$partnerRequest = new Permission();
		$partnerRequest->name = 'Request partnership';
		$partnerRequest->slug = 'partner-join';
		$partnerRequest->level = 1;
		$partnerRequest->link = '/partner/join';
		$partnerRequest->save();

		$downloads = new Permission();
		$downloads->name = 'Downloads';
		$downloads->slug = 'downloads';
		$downloads->level = 1;
		$downloads->link = '/downloads';
		$downloads->save();

		$managerDashboard = new Permission();
		$managerDashboard->name = 'Manager dashboard';
		$managerDashboard->slug = 'manager-dashboard';
		$managerDashboard->level = 1;
		$managerDashboard->link = '/dashboard';
		$managerDashboard->save();

		$support = new Permission();
		$support->name = 'Support';
		$support->slug = 'support';
		$support->level = 1;
		$support->link = '/support';
		$support->save();

		$support = new Permission();
		$support->name = 'Answer Support';
		$support->slug = 'support';
		$support->level = 2;
		$support->link = '/support';
		$support->save();

		foreach($levels as $key => $value ) {

			$users = new Permission();
			$users->name = $value . ' users';
			$users->slug = 'manager-users';
			$users->level = $key + 1;
			$users->link = '/users';
			$users->save();

			$accounts = new Permission();
			$accounts->name = $value . ' accounts';
			$accounts->slug = 'manager-accounts';
			$accounts->level = $key + 1;
			$accounts->link = '/accounts';
			$accounts->save();

			$deposits = new Permission();
			$deposits->name = $value . ' deposits';
			$deposits->slug = 'manager-deposits';
			$deposits->level = $key + 1;
			$deposits->link = '/deposits';
			$deposits->save();

			$leads = new Permission();
			$leads->name = $value . ' leads';
			$leads->slug = 'manager-leads';
			$leads->level = $key + 1;
			$leads->link = '/leads';
			$leads->save();

			$withdrawals = new Permission();
			$withdrawals->name = $value . ' withdrawals';
			$withdrawals->slug = 'manager-withdrawals';
			$withdrawals->level = $key + 1;
			$withdrawals->link = '/withdrawals';
			$withdrawals->save();

			$transfers = new Permission();
			$transfers->name = $value . ' transfers';
			$transfers->slug = 'manager-transfers';
			$transfers->level = $key + 1;
			$transfers->link = '/transfers';
			$transfers->save();

			$partners = new Permission();
			$partners->name = $value . ' partner';
			$partners->slug = 'manager-partners';
			$partners->level = $key + 1;
			$partners->link = '/partners';
			$partners->save();

			$settings = new Permission();
			$settings->name = $value . ' settings';
			$settings->slug = 'manager-settings';
			$settings->level = $key + 1;
			$settings->link = '/settings';
			$settings->save();

			$settings = new Permission();
			$settings->name = $value . ' affiliate';
			$settings->slug = 'manager-affiliate';
			$settings->level = $key + 1;
			$settings->link = '/partner';
			$settings->save();

		}
	}
}

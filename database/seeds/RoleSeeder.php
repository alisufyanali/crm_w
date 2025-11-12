<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\Permission;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $permissions = Permission::where('level', 3)->get();

        $managerDashboard = Permission::where('slug', 'manager-dashboard')->first();
        $managerUsers = Permission::where('slug', 'manager-users')->first();
        $managerAccounts = Permission::where('slug', 'manager-accounts')->first();
        $managerDeposits = Permission::where('slug', 'manager-deposits')->first();
        $managerWithdrawals = Permission::where('slug', 'manager-withdrawals')->first();
        $managerTransfers = Permission::where('slug', 'manager-transfers')->first();
        $managerPartners = Permission::where('slug', 'manager-partners')->first();

        $partner = Permission::where('slug', 'partner')->where('level', 1)->first();
        $confirmedPartner = Permission::where('slug', 'partner')->where('level', 2)->first();
        $partnerJoin = Permission::where('slug', 'partner-join')->first();
        $downloads = Permission::where('slug', 'downloads')->first();
        $support = Permission::where('slug', 'support')->where('level', 1)->first();
        $managerSupport = Permission::where('slug', 'support')->where('level', 2)->first();

        $admin = new Role();
        $admin->name = 'Admin';
        $admin->slug = 'admin';
        $admin->save();

        foreach ($permissions as $permission) {
            $admin->permissions()->attach($permission);
        }
        $admin->permissions()->attach($managerDashboard);
        $admin->permissions()->attach($managerSupport);

        $manager = new Role();
        $manager->name = 'Manager';
        $manager->slug = 'manager';
        $manager->save();
        $manager->permissions()->attach($managerDashboard);
        $manager->permissions()->attach($managerUsers);
        $manager->permissions()->attach($managerAccounts);
        $manager->permissions()->attach($managerDeposits);
        $manager->permissions()->attach($managerWithdrawals);
        $manager->permissions()->attach($managerTransfers);
        $manager->permissions()->attach($managerPartners);
        $manager->permissions()->attach($managerSupport);

        $affiliate = new Role();
        $affiliate->name = 'Affiliate';
        $affiliate->slug = 'affiliate';
        $affiliate->save();
        $affiliate->permissions()->attach($confirmedPartner);
        $affiliate->permissions()->attach($downloads);
        $affiliate->permissions()->attach($support);

        $ib = new Role();
        $ib->name = 'Introducing broker';
        $ib->slug = 'partner';
        $ib->save();
        $ib->permissions()->attach($confirmedPartner);
        $ib->permissions()->attach($downloads);
        $ib->permissions()->attach($support);

        $trader = new Role();
        $trader->name = 'Trader';
        $trader->slug = 'trader';
        $trader->save();
        $trader->permissions()->attach($partner);
        $trader->permissions()->attach($partnerJoin);
        $trader->permissions()->attach($downloads);
        $trader->permissions()->attach($support);
    }
}

<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Account;
use App\Models\AccountType;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;

class AccountSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $admin = User::find(1);
        $joe = User::find(4);
        $dev = User::find(5);

    /*    $demo = new Account;
        $demo->account = 10025471;
        $demo->user_id = $admin->id;
        $demo->server_id = 1;
        $demo->group_id = 1;
        $demo->save();

        $live = new Account;
        $live->account = 2132686172;
        $live->user_id = $admin->id;
        $live->server_id = 2;
        $live->group_id = 2;
        $live->save();

        $demodev = new Account;
        $demodev->account = 10025549;
        $demodev->user_id = $dev->id;
        $demodev->server_id = 1;
        $demodev->group_id = 1;
        $demodev->save();

        $livedev = new Account;
        $livedev->account = 2132687825;
        $livedev->user_id = $dev->id;
        $livedev->server_id = 2;
        $livedev->group_id = 2;
        $livedev->save();

        $demojoe = new Account;
        $demojoe->account = 10025909;
        $demojoe->user_id = $joe->id;
        $demojoe->server_id = 1;
        $demojoe->group_id = 1;
        $demojoe->save();

        $livejoe = new Account;
        $livejoe->account = 7000;
        $livejoe->user_id = $joe->id;
        $livejoe->server_id = 2;
        $livejoe->group_id = 2;
        $livejoe->save();

        $joelive = new Account;
        $joelive->account = 66666;
        $joelive->user_id = $joe->id;
        $joelive->server_id = 2;
        $joelive->group_id = 2;
        $joelive->save();
        */
    }
}

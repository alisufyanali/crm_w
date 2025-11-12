<?php

namespace Database\Seeders;

use App\Models\Group;
use App\Models\Whitelabel;
use App\Models\Server;
use Illuminate\Database\Seeder;

class GroupSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

		$group = new Group();
        $group->name = 'demoforex';
        $group->type  = 'demo';
        $group->currency_id = 1;
        $group->save();

        $group->servers()->save( Server::find(1) );
        $group->whitelabels()->saveMany( Whitelabel::all() );


        $live = new Group();
        $live->name = 'TTFX_CRM';
        $live->type = 'live';
        $live->currency_id = 1;
        $live->save();

        $live->servers()->save( Server::find(1) );
        $live->whitelabels()->saveMany( Whitelabel::all() );

    }
}

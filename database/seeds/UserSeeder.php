<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Role;
use App\Models\Product;
use App\Models\Promo;
use App\Models\Currency;
use App\Models\Permission;
use App\Models\Leverage;
use Carbon\Carbon;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
    	$adminRole = Role::where('slug','admin')->first();
        $managerRole = Role::where('slug', 'manager')->first();
        $traderRole = Role::where('slug', 'trader')->first();
        $partnerRole = Role::where('slug', 'partner')->first();

        $leverage = Leverage::find(1);
		$products = Product::all();
/*
        $manageUser = Permission::where('slug','manage-users')->first();
        $manageAccount = Permission::where('slug','manage-accounts')->first();
        $manageUpload = Permission::where('slug','manage-upload')->first();
        $manageDownload = Permission::where('slug','manage-download')->first();
*/
        $adminPermissions = $adminRole->permissions;
        $managerPermissions = $managerRole->permissions;
        $traderPermissions = $traderRole->permissions;
        $partnerPermissions = $partnerRole->permissions;

    	$admin = new User();
    	$admin->firstname = 'Admin';
		$admin->lastname = 'CLM';
		$admin->email = 'admin@example.com';
		$admin->api_token = Str::random(60);
		$admin->password = Hash::make('password');
		$admin->currency = 1;
		$admin->leverage = 1;
		$admin->country = 'US';
		$admin->birthday = Carbon::parse('04.03.1990');
		$admin->city = 'New York City';
		$admin->state = 'NY';
		$admin->zipcode = '10036';
		$admin->address = '59 West 46th Street';
		$admin->phone = '+16469806697';
		$admin->whatsapp = true;
		$admin->type = 1;
		$admin->status = 'Verified';
		$admin->save();

        $adminCode = new Promo;
        $adminCode->user_id = $admin->id;
        $adminCode->code = Str::random(8);
        $adminCode->name = 'Invite your friends';
        $adminCode->save();

        $admin->promos()->saveMany( [ $adminCode ] );
		$admin->roles()->attach( $adminRole );
		$admin->permissions()->attach( $adminPermissions );
    	$admin->products()->saveMany( $products );

		$manager = new User();
		$manager->firstname  = 'Manager';
		$manager->lastname = 'CLM';
		$manager->email = 'manager@example.com';
		$manager->promo_id = 1;
		$manager->api_token = Str::random(60);
		$manager->password = Hash::make('password');
		$manager->currency = 1;
		$manager->leverage = 2;
		$manager->country = 'US';
		$manager->birthday = Carbon::parse('01.01.1984');
		$manager->city = 'New York City';
		$manager->state = 'NY';
		$manager->zipcode = '10036';
		$manager->address = '59 West 46th Street';
		$manager->phone = '+16469806697';
		$manager->whatsapp = true;
		$manager->type = 1;
		$manager->status = 'Verified';
		$manager->save();
		
		$manager->roles()->attach( $managerRole );
		$manager->permissions()->attach( $managerPermissions );
    	$manager->products()->saveMany( $products );

		$support = new User();
		$support->firstname  = 'Support';
		$support->lastname = 'CLM';
		$support->email = 'support@example.com';
		$support->promo_id = 1;
		$support->api_token = Str::random(60);
		$support->password = Hash::make('password');
		$support->currency = 1;
		$support->leverage = 3;
		$support->country = 'US';
		$support->birthday = Carbon::parse('01.01.1984');
		$support->city = 'New York City';
		$support->state = 'NY';
		$support->zipcode = '10036';
		$support->address = '59 West 46th Street';
		$support->phone = '+16469806697';
		$support->whatsapp = true;
		$support->type = 1;
		$support->status = 'Verified';
		$support->save();

		$support->roles()->attach( $managerRole );
		$support->permissions()->attach( $managerPermissions );
    	$support->products()->saveMany( $products );

		$trader = new User();
		$trader->firstname = 'John';
		$trader->lastname = 'Doe';
		$trader->email = 'johndoe@example.com';
		$trader->promo_id = 1;
		$trader->api_token = Str::random(60);
		$trader->password = Hash::make('password');
		$trader->currency = 1;
		$trader->leverage = 4;
		$trader->country = 'US';
		$trader->birthday = Carbon::parse('01.01.1984');
		$trader->city = 'New York City';
		$trader->state = 'NY';
		$trader->zipcode = '10036';
		$trader->address = '59 West 46th Street';
		$trader->phone = '+16469806697';
		$trader->whatsapp = true;
		$trader->type = 1;
		$trader->status = 'Pending';
		$trader->save();

		
        $traderCode = new Promo;
        $traderCode->user_id = $trader->id;
        $traderCode->code = Str::random(8);
        $traderCode->name = 'Invite your friends';

        $trader->promos()->saveMany( [ $traderCode ] );

		$trader->roles()->attach( $traderRole );
		$trader->permissions()->attach( $traderPermissions );
    	$trader->products()->saveMany( $products );

    	$partner = new User();
		$partner->firstname = 'Introducing';
		$partner->lastname = 'Broker';
		$partner->email = 'ib@example.com';
		$partner->promo_id = 1;
		$partner->api_token = Str::random(60);
		$partner->password = Hash::make('password');
		$partner->currency = 1;
		$partner->leverage = 4;
		$partner->country = 'US';
		$partner->birthday = Carbon::parse('01.01.1984');
		$partner->city = 'New York City';
		$partner->state = 'NY';
		$partner->zipcode = '10036';
		$partner->address = '59 West 46th Street';
		$partner->phone = '+16469806697';
		$partner->whatsapp = true;
		$partner->type = 1;
		$partner->status = 'Verified';
		$partner->save();

        $partnerCode = new Promo;
        $partnerCode->user_id = $partner->id;
        $partnerCode->code = Str::random(8);
        $partnerCode->name = 'Invite your friends';
        $partnerCode->save();

        $newCode = new Promo;
        $newCode->user_id = $partner->id;
        $newCode->code = 'Promocode';
        $newCode->name = 'Default Promocode';
        $newCode->save();

        $partner->promos()->saveMany( [ $partnerCode, $newCode ] );
		$partner->roles()->attach( $partnerRole );
		$partner->permissions()->attach( $partnerPermissions );
    	$partner->products()->saveMany( $products );

    	$dev = new User();
		$dev->firstname = 'Don';
		$dev->lastname = 'Joe';
		$dev->email = 'dev@example.com';
		$dev->promo_id = 1;
		$dev->api_token = Str::random(60);
		$dev->password = Hash::make('password');
		$dev->currency = 1;
		$dev->leverage = 4;
		$dev->country = 'US';
		$dev->birthday = Carbon::parse('01.01.1984');
		$dev->city = 'New York City';
		$dev->state = 'NY';
		$dev->zipcode = '10036';
		$dev->address = '59 West 46th Street';
		$dev->phone = '+16469806697';
		$dev->whatsapp = true;
		$dev->type = 1;
		$dev->status = 'Pending';
		$dev->save();

        $devCode = new Promo;
        $devCode->user_id = $dev->id;
        $devCode->code = Str::random(8);
        $devCode->name = 'Invite your friends';
        $devCode->save();

        $dev->promos()->saveMany( [ $devCode ] );

		$dev->roles()->attach( $traderRole );
		$dev->permissions()->attach( $traderPermissions );
    	$dev->products()->saveMany( $products );
    }
}

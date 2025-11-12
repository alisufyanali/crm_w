<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Permission;
use App\Models\User;
use App\Models\Promo;
use App\Models\Product;
use Carbon\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Database\Seeder;

class AffiliateSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $levels = [ 'View', 'Edit', 'Delete' ];
        $products = Product::all();

        foreach($levels as $key => $value ) {       
            $permission = new Permission();
            $permission->name = $value . ' affiliate';
            $permission->slug = 'affiliate';
            $permission->level = $key + 1;
            $permission->link = '/partners';
            $permission->save();
        }
        
        $affiliate = Permission::where('slug', 'affiliate')->where('level', 2)->first();

        $role = Role::where('slug', 'affiliate')->first();
        $role->permissions()->attach($affiliate);

        $user = new User();
        $user->firstname = 'Affiliate';
        $user->lastname = '';
        $user->email = 'affiliate@example.com';
        $user->promo_id = 1;
        $user->password = Hash::make('password');
        $user->currency = 1;
        $user->leverage = 4;
        $user->country = 'US';
        $user->birthday = Carbon::parse('01.01.1984');
        $user->city = 'New York City';
        $user->state = 'NY';
        $user->zipcode = '10036';
        $user->address = '59 West 46th Street';
        $user->phone = '+16469806697';
        $user->whatsapp = true;
        $user->type = 1;
        $user->status = 'Verified';
        $user->save();

        $promo = new Promo;
        $promo->user_id = $user->id;
        $promo->code = Str::random(8);
        $promo->name = 'Invite your friends';
        $promo->save();

        $user->promos()->saveMany( [ $promo ] );
        $user->roles()->attach( $role );
        $user->permissions()->attach( $role->permissions );
        $user->products()->saveMany( $products );


    }
}

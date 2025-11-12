<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Profile;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class ProfileSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {	

    	$users = User::all();

    	foreach ($users as $user) {
    		$profile = new Profile;
    		$profile->user_id = $user->id;
    		$profile->firstname = $user->firstname;
    		$profile->lastname = $user->lastname;
    		$profile->country = $user->country;
    		$profile->currency = $user->currency;

    		if($user->id === 1) {
				$profile->birthday = Carbon::parse('04.03.1990');
				$profile->city = 'New York City';
				$profile->state = 'NY';
				$profile->zipcode = '10036';
				$profile->address = '59 West 46th Street';
				$profile->phone = '+16469806697';
				$profile->leverage = 100;
    		} else {
    			$profile->birthday = Carbon::parse('01.01.1984');
				$profile->city = 'New York City';
				$profile->state = 'NY';
				$profile->zipcode = '10036';
				$profile->address = '59 West 46th Street';
				$profile->phone = '+16469806697';
				$profile->leverage = 100;
    		}
    		$profile->whatsapp = true;
    		$profile->type = 'Trader';
    		$profile->status = 'Sent';
    		$profile->save();


    		$products = Product::all();
    		
    		$profile->products()->saveMany( $products );
    	}
    }
}

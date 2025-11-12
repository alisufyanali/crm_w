<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Whitelabel;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
	/**
	 * Run the database seeds.
	 *
	 * @return void
	 */
	public function run()
	{
		$forex = new Product;
		$forex->name = 'Forex';
		$forex->save();

		$cfd = new Product;
		$cfd->name = 'Metals';
		$cfd->save();

		$bo = new Product;
		$bo->name = 'Oil';
		$bo->save();
		
		$fx = new Product;
		$fx->name = 'Indices';
		$fx->save();

		$fx = new Product;
		$fx->name = 'Stocks';
		$fx->save();
		
		$fx = new Product;
		$fx->name = 'Cryptos';
		$fx->save();
		
		$fx = new Product;
		$fx->name = 'Options';
		$fx->save();


		$whitelabels = Whitelabel::all();
		$forex->whitelabels()->saveMany($whitelabels);
		$cfd->whitelabels()->saveMany($whitelabels);
		$bo->whitelabels()->saveMany($whitelabels);
		$fx->whitelabels()->saveMany($whitelabels);

	}
}

<?php

namespace Database\Seeders;

use App\Models\Leverage;
use Illuminate\Database\Seeder;

class LeverageSeeder extends Seeder
{
	/**
	 * Run the database seeds.
	 *
	 * @return void
	 */
	public function run()
	{
		$zero = new Leverage;
		$zero->name = '1:1';
		$zero->leverage = '1';
		$zero->save();

		$fifty = new Leverage;
		$fifty->name = '1:50';
		$fifty->leverage = '50';
		$fifty->save();

		$hundred = new Leverage;
		$hundred->name = '1:100';
		$hundred->leverage = '100';
		$hundred->save();

		$hundredfifty = new Leverage;
		$hundredfifty->name = '1:150';
		$hundredfifty->leverage = '150';
		$hundredfifty->save();

		$twohundred = new Leverage;
		$twohundred->name = '1:200';
		$twohundred->leverage = '200';
		$twohundred->save();

		$twohundred = new Leverage;		
		$twohundred->name = '1:400';
		$twohundred->leverage = '400';
		$twohundred->save();

		$twohundred = new Leverage;
		$twohundred->name = '1:500';
		$twohundred->leverage = '500';
		$twohundred->save();
	}
}

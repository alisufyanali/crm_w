<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
		$deposit = new Faq();
		$deposit->category = 'Deposit / Withdrawal';
		$deposit->question = 'Deposit rejected';
		$deposit->answer = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.';
		$deposit->save();

		$withdrawal = new Faq();
		$withdrawal->category = 'Deposit / Withdrawal';
		$withdrawal->question = 'Withdrawal rejected';
		$withdrawal->answer = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.';
		$withdrawal->save();
    }
}

<?php

namespace Database\Seeders;

use App\Models\Account;
use App\Models\Transfer;
use App\Models\Deposit;
use App\Models\Withdrawal;
use Illuminate\Database\Seeder;

class TransactionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
    	$accounts = Account::all();

    	foreach($accounts as $account) {

		/*	$transfer = new Transfer;
            $transfer->user_id = $account->user()->first()->id;
			$transfer->sender_id = $account->id;
			$transfer->reciever_id = $account->id;
			$transfer->currency = 1;
			$transfer->amount = 1000;
			$transfer->comment = 'Initial fake transfer';
			$transfer->save(); */

            $deposit = new Deposit;
            $deposit->user_id = $account->user()->first()->id;
            $deposit->account_id = $account->id;
            $deposit->amount = 1000;
            $deposit->currency = 1;
            $deposit->comment = 'Initial fake deposit';
            $deposit->save();

           /* $withdrawal = new Withdrawal;
            $withdrawal->user_id = $account->user()->first()->id;
            $withdrawal->account = $account->id;
            $withdrawal->amount = 1000;
            $withdrawal->currency_id = 1;
            $withdrawal->comment = 'Initial fake withdrawal';
            $withdrawal->save(); */
    	}
    }
}

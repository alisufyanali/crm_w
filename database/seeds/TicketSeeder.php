<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Ticket;
use Illuminate\Database\Seeder;

class TicketSeeder extends Seeder
{
	/**
	 * Run the database seeds.
	 *
	 * @return void
	 */
	public function run()
	{
		$user = User::find(4);

		$ticket = new Ticket();
		$ticket->user()->associate( $user );
		$ticket->subject = 'Test problem';
		$ticket->department = 'Support';
		$ticket->status = 'Pending';
		$ticket->save();

		$approved = new Ticket();
		$approved->user()->associate( $user );
		$approved->subject = 'Test approved';
		$approved->department = 'Support';
		$approved->status = 'Open';
		$approved->save();

		$rejected = new Ticket();
		$rejected->user()->associate( $user );
		$rejected->subject = 'Test rejected';
		$rejected->department = 'Support';
		$rejected->status = 'Solved';
		$rejected->save();
	}
}

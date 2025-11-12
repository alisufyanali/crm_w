<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Ticket;
use App\Models\Message;
use Illuminate\Database\Seeder;

class MessageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

        $tickets = Ticket::all();

        $support = User::find(3);

        foreach ($tickets as $ticket) {

	    	$message = new Message();
			$message->message = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.';
			$message->created_at = '2020-04-28 11:39:00';

			$message->user()->associate( $ticket->user_id );
			$message->ticket()->associate( $ticket );

			$message->save();

			$response = new Message();
			$response->message = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.';
			$response->created_at = '2020-04-28 11:39:00';

			$response->user()->associate( $support );
			$response->ticket()->associate( $ticket );

			$response->save();


			$request = new Message();
			$request->message = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.';
			$request->created_at = '2020-04-28 11:39:00';

			$request->user()->associate( $ticket->user_id );
			$request->ticket()->associate( $ticket );

			$request->save();

		}
    }
}

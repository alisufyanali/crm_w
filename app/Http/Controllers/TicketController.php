<?php

namespace App\Http\Controllers;

use Auth;
use Carbon\Carbon;
use App\Models\User;
use App\Models\Role;
use App\Models\Ticket;
use App\Models\Message;
use App\Events\TicketCreate;
use App\Events\TicketUpdate;
use Illuminate\Http\Request;

class TicketController extends Controller
{
	public function index(Request $request) {

		$withUser = $request->has('user_id') && $request->user_id !== 'All';
		
		if($withUser) {
			$id = $request->user_id;
		} else {
			$id = Auth::id();
		}

		$support = Auth::user();
		// TODO: Change to permission
		$isSupport = $support->hasRole('admin') || $support->hasRole('manager');

		if( $isSupport && !$withUser ) {
			$tickets = Ticket::has('user')->with('user')->orderBy('updated_at', 'desc');
		} else {
			$tickets = Ticket::has('user')->with('user')->where('user_id', $id)->orderBy('updated_at', 'desc');
		}

		if( $isSupport && $request->has('status') && $request->status !== 'All' ) {
			$tickets->where('status', $request->status);
		}
		if( $isSupport && $request->has('department') && $request->department !== 'All' ) {
			$tickets->where('department', $request->department);
		}


		return response()->json($tickets->get(), 200);
	}

	public function show( $id )
	{
		$user = Auth::user();
		$ticket = Ticket::find($id);
		if($user->hasRole('admin') || $user->hasRole('manager') ) {
			$ticket->admin_read_at = Carbon::now();
		} else {
			$ticket->read_at = Carbon::now();
		}
		$ticket->save();

		$ticket->messages = $ticket->messages()->get();

		foreach ( $ticket->messages as $message ) {
			$user = $message->user;
			$message['name'] = $user->firstname . ' ' . $user->lastname;
			$message['avatar'] = $user->avatar ? url($user->avatar) : null;
			$message['type'] = $user->roles->first()->slug;
		}

		$ticket->uploads = $ticket->uploads()->get();

		return response()->json($ticket, 200, [], JSON_NUMERIC_CHECK);
	}

	public function store(Request $request) {

		$request->validate([
			'subject' => 'required',
			'department' => 'required',
			'message' => 'required'
		]);
		$user = Auth::user();
		$withUser = $request->has('user_id') && $request->user_id !== 'All';
		
		$ticket = new Ticket;

		if($withUser) {
			$ticket->user_id = $request->user_id;
		} else {
			$ticket->user_id = $user->id;
		}
		$ticket->subject = $request->subject;
		$ticket->department = $request->department;
		$ticket->status = 'Open';

		$ticket->save();

		$message = new Message();
		
		$message->user()->associate($user->id);
		$message->ticket()->associate($ticket->id);
		$message->message = $request->message;
		$message->save();

		event(new TicketCreate( $ticket ));

		return response()->json( [ 'ticket' => $ticket->id, 'message' => 'Your support ticket has been sent' ], 200);
		
	}

	public function comment (Request $request)
	{
		$request->validate([
			'ticket_id' => 'required',
			'message' => 'required'
		]);

		$user = Auth::user();

		$ticket = Ticket::findOrFail( $request->ticket_id );
		$ticket->updated_at = Carbon::now();
		if($user->hasRole('admin') || $user->hasRole('manager') ) {
			$ticket->read_at = null;
		} else {
			$ticket->admin_read_at = null;
		}
		$ticket->save();

		$new = new Message();
		$new->user()->associate($user->id);
		$new->ticket()->associate($request->ticket_id);
		$new->message = $request->message;
		$new->save();

		$new['name'] = $user->firstname . ' ' . $user->lastname;
		$new['type'] = $user->roles[0]->slug;

		if( $user->hasRole('admin') || $user->hasRole('manager') ) event(new TicketUpdate( $ticket ));

		return response()->json( $new, 200 );

	}

	public function getUnreadTickets (Request $request)
	{
		if($request->has('user_id')) {
			$id = $request->user_id;
		} else {
			$id = Auth::id();
		}

		if($user->hasRole('admin') || $user->hasRole('manager') ) {	
			$tickets = Ticket::where('admin_read_at', null)->count();
		} else {
			$tickets = Ticket::where('user_id', $id)->where('read_at', null)->count();
		}

		return response()->json( $tickets, 200 );

	}


	public function update($id, Request $request)
    {
    	$request->validate([
			'status'		=> 'nullable|string',
			'department'	=> 'nullable|string',
		]);
		$ticket = Ticket::find($id);
		
		if($request->has('status') || $request->has('department')) {
			if($request->has('status')) $ticket->status = $request->status;
			if($request->has('department')) $ticket->department = $request->department;
			$ticket->save();
		}

        return response()->json( $ticket, 200 );
    }


    /**
     * Remove the specified resource from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        Ticket::destroy($id);

        return response()->json( [
            'message'   => 'Ticket deleted successfully',
        ], 200); 
    }
}

<?php

namespace App\Events;

use App\Models\User;
use App\Models\Ticket;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class TicketCreate
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /** @var User */
    public $user;
    /** @var Ticket */
    public $ticket;
    /** @var string */
    public $url;
    /**
     * Create a new event instance.
     *
     * @return void
     */
    public function __construct( Ticket $ticket )
    {
        $this->user = $ticket->user;
        $this->ticket = $ticket;
        $this->url = env('APP_URL');
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return \Illuminate\Broadcasting\Channel|array
     */
    public function broadcastOn()
    {
        return [];
    }
}

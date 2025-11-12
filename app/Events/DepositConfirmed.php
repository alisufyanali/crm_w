<?php

namespace App\Events;

use App\Models\Deposit;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class DepositConfirmed
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /** @var Deposit */
    public $deposit;
    /** @var string */
    public $url;

    /**
     * Create a new event instance.
     */
    public function __construct( Deposit $deposit )
    {
        $this->deposit = $deposit;
        $this->url = env('APP_URL');
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return array<int, \Illuminate\Broadcasting\Channel>
     */
    public function broadcastOn(): array
    {
        return [];
    }
}

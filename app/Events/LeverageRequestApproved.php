<?php

namespace App\Events;

use App\Models\LeverageRequest;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class LeverageRequestApproved
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /** @var LeverageRequest */
    public $leverageRequest;

    /**
     * Create a new event instance.
     */
    public function __construct( LeverageRequest $leverageRequest )
    {
        $this->leverageRequest = $leverageRequest;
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

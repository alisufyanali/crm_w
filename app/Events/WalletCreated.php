<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

use App\Models\User;
use App\Models\Wallet;

class WalletCreated
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /** @var User */
    public $user;
    /** @var Wallet */
    public $wallet;

    /**
     * Create a new event instance.
     */
    public function __construct( Wallet $wallet )
    {
        $this->user = $wallet->user;
        $this->wallet = $wallet;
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

<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class UserDocumentsUploaded
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /** @var string */
    public $user;
    /** @var string */
    public $url;
    /**
     * Create a new event instance.
     *
     * @return void
     */
    public function __construct( $user )
    {
        $this->user = $user;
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

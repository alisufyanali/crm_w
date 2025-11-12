<?php

namespace App\Events;

use App\Models\Account;
use App\Models\User;
use App\Models\Server;
use App\Models\Setting;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class NewLiveAccount
{
    use Dispatchable, InteractsWithSockets, SerializesModels;
    
    /** @var User */
    public $user;
    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $account;
    /** @var string */
    public $password;
    /** @var string */
    public $url;
    /** @var string */
    public $server;

    /**
     * Create a new event instance.
     *
     * @return void
     */
    public function __construct( Account $account, $password )
    {
        $company = Setting::where('name', 'Company')->first();
        $this->user = $account->user;
        $this->company = $company->value;
        $this->name = $account->user->firstname . ' ' . $account->user->lastname;
        $this->account = $account->account;
        $this->password = $password;
        $this->url = env('APP_URL');
        $this->server = $account->server->name;
    }

    /**
     * Get the channels the event should broadcast on.
     *
     * @return \Illuminate\Broadcasting\Channel|array
     */
    public function broadcastOn()
    {
        return new PrivateChannel('channel-name');
    }
}

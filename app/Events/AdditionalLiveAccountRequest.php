<?php

namespace App\Events;

use App\Models\Account;
use App\Models\Group;
use App\Models\User;
use App\Models\Setting;
use App\Models\Currency;
use App\Models\Leverage;
use App\Models\LiveRequest;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class AdditionalLiveAccountRequest
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    /** @var string */
    public $id;
    /** @var string */
    public $user;
    /** @var string */
    public $name;
    /** @var string */
    public $group;
    /** @var string */
    public $currency;
    /** @var string */
    public $leverage;
    /** @var string */
    public $server;
    /**
     * Create a new event instance.
     */
    public function __construct( LiveRequest $request )
    {
        $company = Setting::where('name', 'Company')->first();
        $group = Group::findOrFail($request->group_id);

        $this->id = $request->id;
        $this->user = User::findOrFail($request->user_id);
        $this->group = $group;
        $this->currency = Currency::findOrFail($request->currency_id);
        $this->leverage = Leverage::findOrFail($request->leverage_id);
        $this->server = $group->server;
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

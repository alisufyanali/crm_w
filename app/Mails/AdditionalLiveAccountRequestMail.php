<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Setting;
use App\Models\LiveRequest;
use App\Models\MailTemplate;
use App\Events\AdditionalLiveAccountRequest;
use Spatie\MailTemplates\TemplateMailable;
use Illuminate\Support\Facades\Log;

class AdditionalLiveAccountRequestMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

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

    public function __construct (AdditionalLiveAccountRequest $event)
    {
        $this->id = $event->id;
        $this->name = $event->user->firstname . ' ' . $event->user->lastname;
        $this->group = $event->group->name;
        $this->currency = $event->currency->code;
        $this->leverage = '1:' . $event->leverage->leverage;
    }
}

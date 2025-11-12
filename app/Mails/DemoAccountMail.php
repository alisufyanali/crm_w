<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Setting;
use App\Events\NewDemoAccount;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class DemoAccountMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;
    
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

    public function __construct (NewDemoAccount $event)
    {
        $this->company = $event->company;
        $this->name = $event->user->firstname . ' ' . $event->user->lastname;
        $this->account = $event->account;
        $this->password = $event->password;
        $this->url = $event->url;
        $this->server = $event->server;
    }
}

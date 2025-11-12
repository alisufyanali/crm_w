<?php

namespace App\Mails;

use App\Models\Setting;
use App\Models\User;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class ManagerAccountMail extends TemplateMailable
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

    public function __construct (User $user)
    {
        $company = Setting::where('name', 'Company')->first();

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->url = '';
    }
}

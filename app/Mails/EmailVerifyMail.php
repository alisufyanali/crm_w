<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class EmailVerifyMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $email;
    /** @var string */
    public $url;


    public function __construct (User $user, $url)
    {
        $company = Setting::where('name', 'Company')->first();

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->url = $url;
    }
}

<?php

namespace App\Mails;

use App\Models\User;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class PasswordResetMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $name;
    
    /** @var string */
    public $email;

    /** @var string */
    public $url;

    public function __construct (User $user, $url)
    {
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->url  = $url;
    }
}

<?php

namespace App\Mails;

use App\Models\User;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class FundingInstructionsMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $name;
    
    /** @var string */
    public $email;

    public function __construct (User $user)
    {
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
    }
}

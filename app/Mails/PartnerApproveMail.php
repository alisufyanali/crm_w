<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class PartnerApproveMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $type;

    public function __construct (User $user, $type)
    {
        $company = Setting::where('name', 'Company')->first();

        $this->company = $company->value;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->type = $type;
    }
}

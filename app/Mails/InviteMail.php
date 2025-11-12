<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Promo;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class InviteMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $referral_link;

    public function __construct (User $user)
    {
        $company = Setting::where('name', 'Company')->first();
        $code = $user->promos[0]->code;

        $this->company = $company->value;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->referral_link = config('app.url') . '/ref?code=' . $code;
    }
}

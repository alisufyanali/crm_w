<?php

namespace App\Mails;

use App\Models\Setting;
use App\Models\User;
use App\Models\MailTemplate;
use App\Models\Deposit;
use Spatie\MailTemplates\TemplateMailable;

class MarginCallMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $email;
    /** @var string */
    public $amount;
    /** @var string */
    public $currency;
    /** @var string */
    public $status;

    public function __construct (User $user)
    {
        $company = Setting::where('name', 'Company')->first();

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->currency = $user->currency;
        $this->email = $user->email;
        $this->status = Deposit::first()->status;
    }
}

<?php

namespace App\Mails;

use App\Models\User;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class DepositMail extends TemplateMailable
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
    /** @var string */
    public $url;

    public function __construct (Deposit $deposit, $status, $url)
    {
        $company = Setting::where('name', 'Company')->first();
        $user = $deposit->user;

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->amount = $deposit->amount;
        $this->currency = $deposit->currency;
        $this->email = $user->email;
        $this->status = $status;
        $this->url = $url;
    }
}

<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Currency;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class BaseCurrencyChangedMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $email;
    /** @var string */
    public $currency;
    /** @var string */

    public function __construct (User $user)
    {
        $company = Setting::where('name', 'Company')->first();

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->currency = Currency::find($user->currency)->name;
        $this->email = $user->email;
    }
}

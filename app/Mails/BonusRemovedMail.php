<?php

namespace App\Mails;

use App\Models\Setting;
use App\Models\BonusHistory;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class BonusRemovedMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $amount;

    public function __construct (BonusHistory $bonus)
    {
        $company = Setting::where('name', 'Company')->first();
        $user = $bonus->user;

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->amount = $bonus->amount;
    }
}

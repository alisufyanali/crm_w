<?php

namespace App\Mails;

use App\Models\User;
use App\Models\LeverageRequest;
use App\Models\Leverage;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class LeverageRequestApprovedMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $company;
    /** @var string */
    public $name;
    /** @var string */
    public $email;
    /** @var string */
    public $account;
    /** @var string */
    public $current_leverage;
    /** @var string */
    public $requested_leverage;

    public function __construct ( LeverageRequest $leverageRequest )
    {
        $company = Setting::where('name', 'Company')->first();

        $user = $leverageRequest->user;

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->account = $leverageRequest->account_id;
        $this->current_leverage = Leverage::find($user->leverage)->name;
        $this->requested_leverage = $leverageRequest->leverage->name;
    }
}

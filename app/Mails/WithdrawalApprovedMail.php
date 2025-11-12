<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Withdrawal;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class WithdrawalApprovedMail extends TemplateMailable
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
    public $amount;
    /** @var string */
    public $status;
    /** @var string */
    public $withdrawal_id;
    /** @var string */
    public $currency;
    /** @var string */
    public $wallet_name;
    /** @var string */
    public $wallet_address;


    public function __construct (User $user, Withdrawal $withdrawal)
    {
        $company = Setting::where('name', 'Company')->first();

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->account = $withdrawal->account;
        $this->amount = $withdrawal->amount;
        $this->status = $withdrawal->status;
        $this->withdrawal_id = $withdrawal->id;
        $this->currency = $withdrawal->account->group->currency->code;
        $this->wallet_name = $withdrawal->wallet->name;
        $this->wallet_address = $withdrawal->wallet->address;
    }
}

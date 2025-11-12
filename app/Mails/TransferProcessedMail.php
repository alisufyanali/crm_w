<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Transfer;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class TransferProcessedMail extends TemplateMailable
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
    public $currency_from;
    /** @var string */
    public $currency_to;
    /** @var string */
    public $transfer_id;
    /** @var string */
    public $account_from;
    /** @var string */
    public $account_to;


    public function __construct (Transfer $transfer)
    {
        $company = Setting::where('name', 'Company')->first();
        $user = $transfer->user;

        $this->company = $company->name;
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->transfer_id = $transfer->id;
        $this->currency_from = $transfer->currency_from->name;
        $this->currency_to = $transfer->currency_to->name;
        $this->amount =  $transfer->amount;
        $this->account_from = $transfer->sender_id;
        $this->account_to = $transfer->receiver_id;
    }
}

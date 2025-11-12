<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Wallet;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class WalletChangedMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $name;
    /** @var string */
    public $email;
    /** @var string */
    public $wallet_currency;
    /** @var string */
    public $wallet_name;
    /** @var string */
    public $wallet_address;


    public function __construct (User $user, Wallet $wallet)
    {
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->wallet_currency = $wallet->currency->name;
        $this->wallet_name = $wallet->name;
        $this->wallet_address = $wallet->address;
    }
}

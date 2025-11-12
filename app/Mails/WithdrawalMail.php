<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Withdrawal;
use App\Models\Setting;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class WithdrawalMail extends TemplateMailable
{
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
   }
}

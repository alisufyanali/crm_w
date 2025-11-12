<?php

namespace App\Listeners;

use App\Events\DepositCreated;
use App\Mails\DepositCreatedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class DepositCreatedNotification
{
    /**
     * Create the event listener.
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     */
    public function handle(DepositCreated $event): void
    {
        $name = 'Deposit - Pending Approval';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->deposit->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new DepositCreatedMail($event->deposit, 'created', $event->url));
        }
    }
}

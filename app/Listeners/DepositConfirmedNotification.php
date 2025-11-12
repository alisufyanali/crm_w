<?php

namespace App\Listeners;

use App\Events\DepositConfirmed;
use App\Mails\DepositConfirmedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class DepositConfirmedNotification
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
    public function handle(DepositConfirmed $event): void
    {
        $name = 'Deposit - Received';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->deposit->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new DepositConfirmedMail($event->deposit, 'confirmed', $event->url));
        }
    }
}

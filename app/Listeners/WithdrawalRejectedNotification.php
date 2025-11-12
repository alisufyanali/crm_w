<?php

namespace App\Listeners;

use App\Events\WithdrawalRejected;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

use App\Mails\WithdrawalRejectedMail;
use App\Models\MailTemplate;

class WithdrawalRejectedNotification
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
    public function handle(WithdrawalRejected $event): void
    {
        $name = 'Withdrawal - Canceled';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new WithdrawalRejectedMail($event->user, $event->withdrawal));
        }
    }
}

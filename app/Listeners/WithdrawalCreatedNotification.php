<?php

namespace App\Listeners;

use App\Events\WithdrawalCreated;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

use App\Mails\WithdrawalCreatedMail;
use App\Models\MailTemplate;

class WithdrawalCreatedNotification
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
    public function handle(WithdrawalCreated $event): void
    {
        $name = 'Withdrawal - Pending';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new WithdrawalCreatedMail($event->user, $event->withdrawal));
        }
    }
}

<?php

namespace App\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

use App\Events\WithdrawalApproved;
use App\Mails\WithdrawalApprovedMail;
use App\Models\MailTemplate;

class WithdrawalApprovedNotification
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
    public function handle(WithdrawalApproved $event): void
    {
        $name = 'Withdrawal - Processed';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new WithdrawalApprovedMail($event->user, $event->withdrawal));
        }
    }
}

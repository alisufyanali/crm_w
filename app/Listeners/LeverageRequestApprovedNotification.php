<?php

namespace App\Listeners;

use App\Events\LeverageRequestApproved;
use App\Mails\LeverageRequestApprovedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class LeverageRequestApprovedNotification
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
    public function handle(LeverageRequestApproved $event): void
    {
        $name = 'Leverage Request - Approved ';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->leverageRequest->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new LeverageRequestApprovedMail( $event->leverageRequest ));
        }
    }
}

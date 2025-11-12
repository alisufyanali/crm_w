<?php

namespace App\Listeners;

use App\Events\LeverageRequestDenied;
use App\Mails\LeverageRequestDeniedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class LeverageRequestDeniedNotification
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
    public function handle(LeverageRequestDenied $event): void
    {
        $name = 'Leverage Request - Denied';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->leverageRequest->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new LeverageRequestDeniedMail( $event->leverageRequest ));
        }
    }
}

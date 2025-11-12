<?php

namespace App\Listeners;

use App\Events\LeverageRequestCreated;
use App\Mails\LeverageRequestCreatedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class LeverageRequestCreatedNotification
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
    public function handle(LeverageRequestCreated $event): void
    {
        $name = 'Leverage Request - Pending Approval';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->leverageRequest->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new LeverageRequestCreatedMail( $event->leverageRequest ));
        }
    }
}

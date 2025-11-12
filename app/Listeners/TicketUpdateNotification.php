<?php

namespace App\Listeners;

use App\Events\TicketUpdate;
use App\Mails\TicketUpdateMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class TicketUpdateNotification
{
    /**
     * Create the event listener.
     *
     * @return void
     */
    public function __construct()
    {
        //
    }

    /**
     * Handle the event.
     *
     * @param  \App\Events\TicketUpdate  $event
     * @return void
     */
    public function handle(TicketUpdate $event)
    {
        $name = 'Ticket update';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new TicketUpdateMail($event->user, $event->ticket, $event->url));
        }
    }
}

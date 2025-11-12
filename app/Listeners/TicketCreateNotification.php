<?php

namespace App\Listeners;

use App\Events\TicketCreate;
use App\Mails\TicketCreateMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class TicketCreateNotification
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
     * @param  \App\Events\TicketCreate  $event
     * @return void
     */
    public function handle(TicketCreate $event)
    {
        $name = 'New Ticket';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new TicketCreateMail($event->user, $event->ticket, $event->url));
        }
    }
}

<?php

namespace App\Listeners;

use App\Events\LiveAccountRequest;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Mails\LiveAccountRequestMail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;


class LiveAccountRequestNotification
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
     * @param  LiveAccountRequest  $event
     * @return void
     */
    public function handle(LiveAccountRequest $event)
    {
        $name = 'Live Account Request';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new LiveAccountRequestMail($event));
        }
    }
}

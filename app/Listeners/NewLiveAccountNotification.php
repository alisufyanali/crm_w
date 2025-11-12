<?php

namespace App\Listeners;

use App\Events\NewLiveAccount;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use App\Models\MailTemplate;
use App\Mails\LiveAccountMail;
use Illuminate\Support\Facades\Mail;

class NewLiveAccountNotification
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
     * @param  NewLiveAccount  $event
     * @return void
     */
    public function handle(NewLiveAccount $event)
    {
        $name = 'New Account (Trader) - Approved';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new LiveAccountMail($event));
        }
    }
}

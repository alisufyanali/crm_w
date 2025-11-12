<?php

namespace App\Listeners;

use App\Events\NewDemoAccount;
use App\Mails\DemoAccountMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class NewDemoAccountNotification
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
     * @param  NewDemoAccount  $event
     * @return void
     */
    public function handle(NewDemoAccount $event)
    {
        $name = 'New Demo Account';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new DemoAccountMail($event));
        }
    }
}

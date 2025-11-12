<?php

namespace App\Listeners;

use Illuminate\Auth\Events\Registered;
use App\Mails\WelcomeMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;

class RegisteredNotification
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
     * @param  Registered  $event
     * @return void
     */
    public function handle(Registered $event)
    {
        Mail::to($event->user->email)
            ->bcc(env('MAIL_BCC'))
            ->send(new WelcomeMail($event->user));
    }
}

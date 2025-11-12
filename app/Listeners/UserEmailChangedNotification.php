<?php

namespace App\Listeners;

use App\Events\UserEmailChanged;
use App\Mails\EmailChangedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class UserEmailChangedNotification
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
    public function handle(UserEmailChanged $event): void
    {
        /*
        $name = 'Email Address Changed';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new EmailChangedMail($event->user));
        }
        */
    }
}

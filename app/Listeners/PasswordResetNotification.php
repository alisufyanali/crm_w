<?php

namespace App\Listeners;

use App\Mails\PasswordResetMail;
use App\Events\ResetPassword;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class PasswordResetNotification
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
     * @param  ResetPassword  $event
     * @return void
     */
    public function handle(ResetPassword $event)
    {
        Mail::to($event->user->email)
            ->bcc(env('MAIL_BCC'))
            ->send(new PasswordResetMail($event->user, $event->url));
    }
}

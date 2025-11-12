<?php

namespace App\Listeners;

use App\Events\UserDocumentsUploaded;
use App\Mails\PendingVerificationMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class UserDocumentsUploadedNotification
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
    public function handle(UserDocumentsUploaded $event): void
    {
        $name = 'New Account (Trader) - Pending Verification';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new PendingVerificationMail($event->user, $event->url));
        }
    }
}

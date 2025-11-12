<?php

namespace App\Listeners;

use App\Events\UserDocumentRejected;
use App\Mails\DocumentRejectedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class UserDocumentRejectedNotification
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
    public function handle(UserDocumentRejected $event): void
    {
        $name = 'New Account (Trader) - Documents Rejected';
        $mailable = MailTemplate::where('name', $name)->first();
        $user = $event->upload->user;

        if( $mailable->enabled ) {
            Mail::to($user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new DocumentRejectedMail($event->upload, $event->url));
        }
    }
}

<?php

namespace App\Listeners;

use App\Events\UserDocumentVerified;
use App\Mails\PendingApprovalMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class UserDocumentVerifiedNotification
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
    public function handle(UserDocumentVerified $event): void
    {
        $name = 'New Account (Trader) - Pending Approval';
        $mailable = MailTemplate::where('name', $name)->first();

        $user = $event->upload->user;

        if( $mailable->enabled ) {
            Mail::to($user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new PendingApprovalMail($event->upload, $event->url));
        }
    }
}

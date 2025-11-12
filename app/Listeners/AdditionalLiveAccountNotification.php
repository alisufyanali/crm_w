<?php

namespace App\Listeners;

use App\Events\AdditionalLiveAccount;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use App\Models\MailTemplate;
use App\Mails\AdditionalLiveAccountMail;
use Illuminate\Support\Facades\Mail;

class AdditionalLiveAccountNotification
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
    public function handle(AdditionalLiveAccount $event): void
    {
        $name = 'Additional Account (Trader) - Approved';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new AdditionalLiveAccountMail($event));
        }
    }
}

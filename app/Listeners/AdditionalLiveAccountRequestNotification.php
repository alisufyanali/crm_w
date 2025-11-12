<?php

namespace App\Listeners;

use App\Events\AdditionalLiveAccountRequest;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Mails\AdditionalLiveAccountRequestMail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class AdditionalLiveAccountRequestNotification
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
    public function handle(AdditionalLiveAccountRequest $event): void
    {   
        $name = 'Additional Account (Trader) - Pending Approval';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new AdditionalLiveAccountRequestMail($event));
        }
    }
}

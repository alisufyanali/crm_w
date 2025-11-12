<?php

namespace App\Listeners;

use App\Events\PartnerApprove;
use App\Mails\PartnerApproveMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class PartnerApproveNotification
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
     * @param  PartnerApprove  $event
     * @return void
     */
    public function handle(PartnerApprove $event)
    {
        $name = 'New Account (Introducing Broker) - Approved';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new PartnerApproveMail($event->user, $event->type));
        }
    }
}

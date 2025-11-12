<?php

namespace App\Listeners;

use App\Events\TransferProcessed;
use App\Mails\TransferProcessedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class TransferProcessedNotification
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
    public function handle(TransferProcessed $event): void
    {
        $name = 'Internal Transfer Processed';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->transfer->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send( new TransferProcessedMail( $event->transfer ) );
        }
    }
}

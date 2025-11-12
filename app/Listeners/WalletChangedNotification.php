<?php

namespace App\Listeners;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

use App\Events\WalletChanged;
use App\Mails\WalletChangedMail;
use App\Models\MailTemplate;

class WalletChangedNotification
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
    public function handle(WalletChanged $event): void
    {
        $name = 'Wallet changed';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new WalletChangedMail($event->user, $event->wallet));
        }
    }
}

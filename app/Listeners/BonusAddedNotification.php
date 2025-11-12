<?php

namespace App\Listeners;

use App\Events\BonusAdded;
use App\Mails\BonusAddedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;


class BonusAddedNotification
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
    public function handle(BonusAdded $event): void
    {
        $name = 'Trading Credit Added';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->bonus->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new BonusAddedMail($event->bonus, $event->url));
        }
    }
}

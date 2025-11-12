<?php

namespace App\Listeners;

use App\Events\BonusRemoved;
use App\Mails\BonusRemovedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;


class BonusRemovedNotification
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
    public function handle(BonusRemoved $event): void
    {
        $name = 'Trading Credit Added';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->bonus->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new BonusRemovedMail($event->bonus, $event->url));
        }
    }
}

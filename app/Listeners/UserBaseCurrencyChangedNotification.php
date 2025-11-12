<?php

namespace App\Listeners;

use App\Events\UserBaseCurrencyChanged;
use App\Mails\BaseCurrencyChangedMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class UserBaseCurrencyChangedNotification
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
    public function handle(UserBaseCurrencyChanged $event): void
    {
        $name = 'Base Currency Changed';
        $mailable = MailTemplate::where('name', $name)->first();
        if( $mailable->enabled ) {
            Mail::to($event->user->email)
                ->bcc(env('MAIL_BCC'))
                ->send(new BaseCurrencyChangedMail($event->user));
        }
    }
}

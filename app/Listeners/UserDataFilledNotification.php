<?php

namespace App\Listeners;

use App\Events\UserDataFilled;
use App\Mails\MissingDocumentsMail;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Support\Facades\Mail;
use App\Models\MailTemplate;
use Illuminate\Support\Facades\Log;

class UserDataFilledNotification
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
     * @param  \App\Events\UserDataFilled  $event
     * @return void
     */
    public function handle(UserDataFilled $event)
    {
        $user = $event->user;
        $isVerified = $user->verified_at !== null;
        $docsExist = $user->passport !== null && $user->id_front !== null && $user->id_back && $user->proofOfAddress !== null;

        if( !$isVerified && !$docsExist )  {
            $name = 'New Account (Trader) - Missing Documents';
            $mailable = MailTemplate::where('name', $name)->first();
            if( $mailable->enabled ) {
                Mail::to($user->email)
                    ->bcc(env('MAIL_BCC'))
                    ->send(new MissingDocumentsMail($user, $event->url));
            }
        }
    }
}

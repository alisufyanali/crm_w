<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;
use Illuminate\Auth\Notifications\VerifyEmail;
use App\Models\MailTemplate;
use App\Mails\EmailVerifyMail;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The policy mappings for the application.
     *
     * @var array
     */
    protected $policies = [
        // 'App\Model' => 'App\Policies\ModelPolicy',
    ];

    /**
     * Register any authentication / authorization services.
     *
     * @return void
     */
    public function boot()
    {
        $this->registerPolicies();

        VerifyEmail::toMailUsing(function (object $notifiable, string $url) {
            $name = 'Email verification';
            $mailable = MailTemplate::where('name', $name)->first();
            if( $mailable->enabled ) {
                $message = new EmailVerifyMail($notifiable, $url);
                return $message->to($notifiable->email)->bcc(env('MAIL_BCC'));
            }
        });
    }
}

<?php

namespace App\Mails;

use App\Models\User;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Lang;
use Illuminate\Support\Facades\URL;
use Carbon\Carbon;

class WelcomeMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;
    /** @var string */
    public $name;
    
    /** @var string */
    public $email;

    /** @var string */
    public $url;

    public function __construct (User $user)
    {
        $verifyUrl = URL::temporarySignedRoute(
            'verification.verify',
            Carbon::now()->addMinutes(Config::get('auth.verification.expire', 60)),
            [
                'id' => $user->getKey(),
                'hash' => sha1($user->getEmailForVerification()),
            ]
        );
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->url = $verifyUrl;
    }
}

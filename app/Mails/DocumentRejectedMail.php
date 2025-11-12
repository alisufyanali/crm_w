<?php

namespace App\Mails;

use App\Models\Upload;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class DocumentRejectedMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $name;
    /** @var string */
    public $type;
    /** @var string */
    public $url;

    public function __construct (Upload $upload, $url)
    {
        $user = $upload->user;

        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->type = $upload->type;
        $this->url = $url;
    }
}

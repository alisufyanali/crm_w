<?php

namespace App\Mails;

use App\Models\User;
use App\Models\Ticket;
use App\Models\MailTemplate;
use Spatie\MailTemplates\TemplateMailable;

class TicketUpdateMail extends TemplateMailable
{
    protected static $templateModelClass = MailTemplate::class;

    /** @var string */
    public $name;
    /** @var string */
    public $email;
    /** @var string */
    public $ticket_id;
    /** @var string */
    public $ticket_subject;
    /** @var string */
    public $ticket_department;
    /** @var string */
    public $url;

    public function __construct (User $user, Ticket $ticket, $url)
    {
        $this->name = $user->firstname . ' ' . $user->lastname;
        $this->email = $user->email;
        $this->ticket_id = $ticket->id;
        $this->ticket_subject = $ticket->subject;
        $this->ticket_department = $ticket->department;
        $this->url = $url;
    }
}

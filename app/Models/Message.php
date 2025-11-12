<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Message extends Model
{
    use LogsActivity;

    protected $fillable = [
        'user_id',
        'ticket_id',
        'message'
    ];
    
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Message #:subject.id has been {$eventName}');
    }

	public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

	public function ticket()
    {
        return $this->belongsTo('App\Models\Ticket');
    }
}

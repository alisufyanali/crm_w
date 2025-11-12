<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;
use Illuminate\Http\Request;

class Upload extends Model
{
	use SoftDeletes, LogsActivity;

    protected $fillable = [
        'name',
        'type',
        'user_id',
        'ticket_id',
        'url',
        'status',
        'comment'
    ];
    
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Upload #:subject.id has been {$eventName}');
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

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Ticket extends Model
{
    use LogsActivity;

    protected $fillable = [
        'user_id',
        'subject',
        'department',
        'status'
    ];
    
      
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Ticket #:subject.id has been {$eventName}');
    }

	public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function messages()
    {
        return $this->hasMany('App\Models\Message');
    }

    public function uploads()
    {
        return $this->hasMany('App\Models\Upload');
    }
}

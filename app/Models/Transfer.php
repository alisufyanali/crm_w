<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Transfer extends Model
{
    use LogsActivity;

    protected $fillable = [
        'user_id',
        'sender_id',
        'receiver_id',
        'amount',
        'sender_currency',
        'receiver_currency',
        'comment'
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Transfer #:subject.id has been {$eventName}');
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function receiver()
    {
        return $this->belongsTo('App\Models\Account', 'account', 'receiver_id');
    }

    public function currency_to()
    {
        return $this->hasOne('App\Models\Currency', 'id', 'receiver_currency');
    }

    public function sender()
    {
        return $this->belongsTo('App\Models\Account', 'account', 'sender_id');
    }

    public function currency_from()
    {
        return $this->hasOne('App\Models\Currency', 'id', 'sender_currency');
    }
}

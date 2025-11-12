<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;
use Illuminate\Database\Eloquent\SoftDeletes;

class Withdrawal extends Model
{
    use LogsActivity, SoftDeletes;

    protected $fillable = [
        'user_id',
        'account_id',
        'wallet_id',
        'amount',
        'confirm_amount',
        'comment',
        'status',
        'rejected_at',
        'processed_at'
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Withdrawal request has been {$eventName}');
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function account()
    {
        return $this->belongsTo('App\Models\Account');
    }

    public function currency()
    {
        return $this->belongsTo('App\Models\Currency');
    }

    public function wallet()
    {
        return $this->belongsTo('App\Models\Wallet');
    }
}

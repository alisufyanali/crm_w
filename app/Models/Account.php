<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;
use Illuminate\Database\Eloquent\SoftDeletes;

class Account extends Model
{
    use LogsActivity, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'account',
        'user_id',
        'server_id',
        'group_id',
        'product_id',
        'reason',
        'password'
    ];
 
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Account #:subject.id settings has been {$eventName}');
    }
	
	public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

	public function server()
    {
        return $this->belongsTo('App\Models\Server');
    }

    public function group()
    {
        return $this->belongsTo('App\Models\Group');
    }

    public function withdrawals()
    {
        return $this->hasMany('App\Models\Withdrawal')->with([ 'wallet.currency' ]);
    }
}

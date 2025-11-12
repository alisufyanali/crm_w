<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class AffiliateRequest extends Model
{
    use LogsActivity;

    protected $fillable = [
        'user_id',
        'work_industry',
        'average_deposit',
        'has_office',
        'other_broker',
        'clients',
        'volume',
        'website',
        'partner_type',
        'currency_id'
    ];
    
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Partner request has been {$eventName}');
    }

	public function user()
	{
		return $this->belongsTo('App\Models\User');
	}

	public function currency()
	{
		return $this->belongsTo('App\Models\Currency');
	}
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Carbon\Carbon;

class LeverageRequest extends Model
{
    use HasFactory, LogsActivity, SoftDeletes;

    protected $fillable = [
    	'account',
        'user_id',
        'leverage'
    ];
    
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Leverage request #:subject.id settings has been {$eventName}');
    }

	public function user()
	{
		return $this->belongsTo('App\Models\User');
	}

    public function account()
    {
        return $this->belongsTo('App\Models\Account');
    }

	public function leverage()
	{
		return $this->belongsTo('App\Models\Leverage');
	}

}

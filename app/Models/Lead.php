<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Lead extends Model
{
    use HasFactory, LogsActivity;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'firstname', 'lastname', 'email', 'phone', 'country', 'source_id', 'user_id', 'affiliate_id', 'status_id', 'password'
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Lead #:subject.id settings has been {$eventName}');
    }
    

    public function affiliate()
    {
        return $this->belongsTo('App\Models\AffiliateAccount', 'affiliate_id');
    }

    public function user_id()
    {
        return $this->belongsTo('App\Models\User');
    }


    public function source()
    {
        return $this->belongsTo('App\Models\LeadSource');
    }

    public function status()
    {
        return $this->belongsTo('App\Models\LeadStatus');
    }

}

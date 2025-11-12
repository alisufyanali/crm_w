<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class AffiliateGroup extends Model
{
    use HasFactory, LogsActivity;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'mtid',
        'name',
        'deposit',
        'trades',
        'deposits',
        'profitloss',
        'lots',
        'commission',
        'volume'
    ];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Affiliate group #:subject.id settings has been {$eventName}');
    }

    public function accounts()
    {
        return $this->hasMany('App\Models\AffiliateAccount');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class Wallet extends Model
{
    use HasFactory, LogsActivity;

    protected $fillable = [
        'name',
        'address',
        'user_id',
        'currency_id',
        'status',
        'comment',
        'holder_first_name',
        'holder_last_name',
        'cpf_cnpg',
        'pix_key',
    ];
    
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('Wallet #:subject.id has been {$eventName}');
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

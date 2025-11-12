<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Promo extends Model
{
	public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function hits()
    {
        return $this->hasMany('App\Models\PromoHits', 'code', 'id');
    }
}

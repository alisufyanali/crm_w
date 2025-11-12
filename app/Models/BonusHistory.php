<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BonusHistory extends Model
{
    use HasFactory;

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function accounts()
    {
        return $this->hasMany('App\Models\Account');
    }

	public function promos()
    {
        return $this->hasMany('App\Models\Promo');
    }

}

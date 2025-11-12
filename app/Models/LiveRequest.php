<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class LiveRequest extends Model
{
    use HasFactory;

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
	
	public function type()
    {
        return $this->belongsTo('App\Models\AccountType');
    }

    public function group()
    {
        return $this->belongsTo('App\Models\Group');
    }
	
	public function currency()
    {
        return $this->belongsTo('App\Models\Currency');
    }
	
	public function leverage()
    {
        return $this->belongsTo('App\Models\Leverage');
    }

}

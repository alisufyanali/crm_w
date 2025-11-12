<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

class PromoHits extends Model
{
	public $attributes = [ 'hits' => 0 ];

    protected $fillable = [ 'code', 'ref', 'ip', 'date' ];

    public function promo()
    {
        return $this->belongsToOne( 'App\Models\Promo' );
    }
}

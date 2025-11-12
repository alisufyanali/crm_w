<?php

namespace App\Models;

use App\Models\Whitelabel;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
	public $timestamps = false;
	
	public function whitelabels()
    {
        return $this->belongsToMany( Whitelabel::class,'whitelabel_product');
    }
}

<?php

namespace App\Models;

use App\Models\Product;
use App\Models\Group;
use App\Models\Server;
use Illuminate\Database\Eloquent\Model;

class Whitelabel extends Model
{
	public function products()
    {
        return $this->belongsToMany('App\Models\Product', 'whitelabel_product', 'whitelabel_id', 'product_id');
    }

    public function servers()
    {
        return $this->belongsToMany('App\Models\Server', 'whitelabel_server');
    }


    public function groups()
    {
        return $this->belongsToMany('App\Models\Group', 'whitelabel_group');
    }
}

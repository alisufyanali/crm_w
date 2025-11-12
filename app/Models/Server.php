<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Server extends Model
{
	public $timestamps = false;

	 /**
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [
        'password',
    ];
	
	public function whitelabels()
	{
		return $this->belongsToMany('App\Models\Whitelabel', 'whitelabel_server');
	}

	public function accountTypes()
	{
		return $this->belongsToMany('App\Models\AccountType','account_type_server');
	}
}

<?php

namespace App\Models;

use App\Models\User;
use App\Models\Server;
use App\Models\Group;
use App\Models\Profile;
use Illuminate\Database\Eloquent\Model;

class AccountType extends Model
{
    public $timestamps = false;
	
	public function users()
	{
		return $this->belongsToMany('App\Models\User');
	}

	public function server()
	{
		return $this->belongsTo('App\Models\Server');
	}

	public function groups()
	{
		return $this->belongsToMany('App\Models\Group', 'account_type_group');
	}
}

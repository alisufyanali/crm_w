<?php

namespace App\Models;

use App\Models\Whitelabel;
use App\Models\Server;
use App\Models\AccountType;
use App\Models\Group;
use Illuminate\Database\Eloquent\Model;

class Group extends Model
{
	public $timestamps = false;

	/**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'name', 'type', 'currency_id'
    ];
	
	public function whitelabels()
	{
		return $this->belongsToMany(Whitelabel::class,'whitelabel_group');
	}

	public function servers()
	{
		return $this->belongsToMany(Server::class,'server_group');
	}

	public function accountTypes()
	{
		return $this->belongsToMany(AccountType::class,'account_type_group');
	}

    public function currency()
    {
        return $this->belongsTo('App\Models\Currency');
    }
}

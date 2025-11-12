<?php

namespace App\Models;

use Event;
use App\Traits\HasRolesAndPermissions;
use App\Events\ResetPassword;
use App\Notifications\EmailVerify;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;
use Illuminate\Contracts\Translation\HasLocalePreference;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;

class User extends Authenticatable implements HasLocalePreference, MustVerifyEmail
{
    use Notifiable, SoftDeletes, HasRolesAndPermissions, LogsActivity;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'firstname',
        'lastname',
        'email',
        'birthday',
        'country',
        'type',
        'state',
        'zipcode',
        'address',
        'phone',
        'city',
        'leverage',
        'currency',
        'promo_id',
        'referred_by',
        'passport',
        'id_front',
        'id_back',
        'proofOfAddress'
    ];
 
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logFillable()
            ->useLogName('User #:subject.id settings has been {$eventName}');
    }

    /**
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [
        'password', 'remember_token'
    ];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

        /**
     * Send a password reset notification to the user.
     *
     * @param  string  $token
     * @return void
     */
    public function sendPasswordResetNotification($token)
    {
        $url = url('/password/' . $this->token);

        Event::dispatch(new ResetPassword($account, $request->password));

        //$this->notify(new PasswordResetRequest($url));
    }

    public function generateToken()
    {
        $this->api_token = Str::random(60);
        $this->save();

        return $this->api_token;
    }

    /**
     * Get the user's preferred locale.
     *
     * @return string
     */
    public function preferredLocale()
    {
        return $this->locale;
    }

    public function accounts()
    {
        return $this->hasMany('App\Models\Account');
    }

    public function liveAccounts()
    {
        return $this->accounts()->where('type_id', '!=', 1);
    }

    public function referred_by()
    {
        return $this->hasOne('App\Models\User', 'referred_by' );
    }


    public function refer()
    {
        return $this->hasOne('App\Models\User', 'id', 'referred_by' );
    }

    public function referrals()
    {
        return $this->hasMany('App\Models\User', 'referred_by');
    }
    
    public function verified()
    {
        return $this->referrals()->where('status', 'Verified');
    }

    public function uploads()
    {
        return $this->hasMany('App\Models\Upload');
    }

    public function messages()
    {
        return $this->hasMany('App\Models\Message');
    }

    public function tickets()
    {
        return $this->hasMany('App\Models\Ticket');
    }


    public function profile()
    {
        return $this->hasOne('App\Models\Profile');
    }

    public function promos()
    {
        return $this->hasMany('App\Models\Promo');
    }

    public function types()
    {
        return $this->belongsTo(AccountType::class, 'type');
    }

    public function currencies()
    {
        return $this->belongsTo(Currency::class, 'currency');
    }

    public function products()
    {
        return $this->belongsToMany(Product::class, 'user_product');
    }

    public function bonus_histories()
    {
        return $this->hasMany('App\Models\BonusHistory');
    }

    public function leverage()
    {
        return $this->belongsTo('App\Models\Leverage');
    }

    public function affiliateAccounts()
    {
        return $this->hasMany('App\Models\AffiliateAccount');
    }

    public function activeAffiliateAccount()
    {
        return $this->affiliateAccounts()->where('affiliate_accounts.active', '=', 1);
    }

    public function lead()
    {
        return $this->hasOne('App\Models\Lead');
    }

    public function notes()
    {
        return $this->hasMany('App\Models\Notes');
    }

    public function wallets()
    {
        return $this->hasMany('App\Models\Wallet');
    }


    public function deposits()
    {
        return $this->hasMany('App\Models\Deposit');
    }
}

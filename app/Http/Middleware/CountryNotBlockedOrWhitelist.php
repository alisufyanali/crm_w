<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\BlockedCountry;
use App\Models\WhitelistIp;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CountryNotBlockedOrWhitelist
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $location = geoip()->getLocation();
        $blocked = BlockedCountry::where('code', $location->iso_code)->first();
        $whitelist = WhitelistIp::where('ip', $location->ip)->first();

        if ($blocked && !$whitelist) {
            return abort(403);
        }
 
        return $next($request);
    }
}

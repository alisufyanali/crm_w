<?php

namespace App\Http\Middleware;

use Closure;
use App\Models\Setting;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class VerifyPSPToken
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = Setting::where('name', 'PayPro token')->first();

        if ( $request->header('Authorization') !== 'Bearer ' . $token->value ) {
            return abort(403);
        }

        return $next($request);
    }
}

<?php
namespace App\Http\Middleware;

use Auth;
use Closure;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     * @param $request
     * @param Closure $next
     * @param $role
     * @param null $permission
     * @return mixed
     */
    public function handle($request, Closure $next, ...$roles)
    {
        $user = Auth::user();
        foreach($roles as $role) {
        // Check if user has the role This check will depend on how your roles are set up
            if($user->hasRole($role)) {
                return $next($request);
            }
        }
        
        $response = [
            'hasRole' => $user,
            'message' => 'Unauthorized',
        ];

        return response()->json($response, 413);
    }
}

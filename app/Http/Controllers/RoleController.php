<?php

namespace App\Http\Controllers;

use App\Http\Requests\UpdateRoleRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\Models\User;
use App\Models\Role;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $roles = Role::with('permissions')->get();

        return response()->json($roles, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, UpdateRoleRequest $request)
    {
        $user = User::find($id);
        $roles = [];
        foreach ( $request->roles as $role) {
            $role = Role::where('slug', $role)->first();
            if ($role) {
                array_push($roles, $role->id);
            }
        }
        $user->roles()->sync( $roles );

        return response()->json(['user'=> $user ], 200);
    }
}

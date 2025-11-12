<?php

namespace App\Http\Controllers;

use App\Http\Requests\StorePermissionRequest;
use App\Http\Requests\UpdatePermissionRequest;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Permission;

class PermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $permissions = Permission::all();

        return response()->json($permissions, 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, Request $request)
    {
        $user = User::find($id);
        $permissions = [];
        foreach ( $request->permissions as $key => $value ) {
            $permission = Permission::where('slug', $key)->where('level', $value)->first();
            if( $permission ) {
                array_push($permissions, $permission->id);
            }
        }
        $user->permissions()->sync( $permissions );
        return response()->json($request, 200);
    }
}

<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use App\Http\Requests\EmailVerificationRequest;
use Illuminate\Support\Facades\Log;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/


Route::get('/ref', 'PromoController@hit');
Route::get('/loginDirect/{id}', 'Auth\LoginController@loginDirect');

Route::get('/email/verify', function () {
    return view('auth.verify-email');
})->middleware('auth')->name('verification.notice');

Route::get('/email/verify/{id}/{hash}', function (EmailVerificationRequest $request) {
    if (!$request->hasValidSignature()) {
        return redirect('/profile?verify=resend');
    } else {
        $request->fulfill();
        return redirect('/profile');
    }
})->name('verification.verify');


Route::get('/{any?}', function () {
    return view('app');
})->where('any', '^(?!api).*$')->name('app');

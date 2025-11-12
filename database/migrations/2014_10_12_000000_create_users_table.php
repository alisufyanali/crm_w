<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('firstname');
            $table->string('lastname');
            $table->foreignId('leverage')->nullable();
            $table->string('avatar')->nullable();
            $table->string('api_token', 60)->unique()->nullable();
            $table->foreignId('promo_id')->nullable();
            $table->foreignId('referred_by')->nullable();
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('country');
            $table->string('language')->nullable();
            $table->foreignId('currency')->constrained()->onDelete('cascade');
            $table->foreignId('type')->default(1);
            $table->string('password');
            // Profile fields
            $table->date('birthday')->nullable();
            $table->text('phone')->nullable();
            $table->text('whatsapp')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('zipcode')->nullable();
            $table->string('status')->nullable();
            // KYC fields
            $table->foreignId('passport')->nullable();
            $table->foreignId('id_front')->nullable();
            $table->foreignId('id_back')->nullable();
            $table->foreignId('proofOfAddress')->nullable();
            $table->rememberToken();
            $table->timestamp('verified_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('users');
    }
}

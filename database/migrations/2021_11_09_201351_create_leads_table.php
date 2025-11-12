<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLeadsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('firstname');
            $table->string('lastname')->nullable();
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('password')->nullable();
            $table->string('country')->nullable();

            $table->foreignId('source_id');
            $table->foreignId('user_id')->nullable();
            $table->foreignId('affiliate_id')->nullable();

            $table->foreignId('status_id');

            $table->timestamps();
        });

        Schema::table('leads', function (Blueprint $table) {
            $table->foreign('source_id')->references('id')->on('lead_sources');
            $table->foreign('status_id')->references('id')->on('lead_statuses');
            $table->foreign('user_id')->references('id')->on('users');
            $table->foreign('affiliate_id')->references('id')->on('affiliate_accounts');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('leads');
    }
}

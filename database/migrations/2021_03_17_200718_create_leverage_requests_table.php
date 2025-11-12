<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateLeverageRequestsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('leverage_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('account_id')->nullable();
            $table->foreignId('user_id')->nullable();
            $table->foreignId('leverage_id')->nullable();
            $table->string('status')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::table('leverage_requests', function (Blueprint $table) {
            // $table->primary('id');
            $table->foreign('account_id')->references('account')->on('accounts')->onDelete('cascade');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('no action');
            $table->foreign('leverage_id')->references('id')->on('leverages');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('leverage_requests');
    }
}

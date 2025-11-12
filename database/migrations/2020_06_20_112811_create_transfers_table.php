<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateTransfersTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('transfers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id');
            $table->bigInteger('sender_id')->unsigned();
            $table->bigInteger('receiver_id')->unsigned();
            $table->string('amount');
            $table->foreignId('sender_currency')->nullable();
            $table->foreignId('receiver_currency')->nullable();
            $table->string('comment')->nullable();
            $table->timestamps();
        });

        Schema::table('transfers', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('sender_id')->references('account')->on('accounts');
            $table->foreign('receiver_id')->references('account')->on('accounts');
            $table->foreign('sender_currency')->references('id')->on('currencies');
            $table->foreign('receiver_currency')->references('id')->on('currencies');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('transfers');
    }
}

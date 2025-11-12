<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateUsersForeignTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            $table->foreign('type')->references('id')->on('account_types');
            $table->foreign('leverage')->references('id')->on('leverages');
            $table->foreign('promo_id')->references('id')->on('promos')->onDelete('cascade');
            $table->foreign('referred_by')->references('id')->on('users');
            $table->foreign('currency')->references('id')->on('currencies');

            $table->foreign('passport')->references('id')->on('uploads');
            $table->foreign('id_front')->references('id')->on('uploads');
            $table->foreign('id_back')->references('id')->on('uploads');
            $table->foreign('proofOfAddress')->references('id')->on('uploads');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('users_foreign');
    }
}

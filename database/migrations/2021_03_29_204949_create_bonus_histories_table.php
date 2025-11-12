<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateBonusHistoriesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('bonus_histories', function (Blueprint $table) {
            $table->id();
			$table->foreignId('user_id');           // $table->foreignId('user_id')->constrained()->onDelete('no action');
            $table->foreignId('promo_id')->nullable();
            $table->foreignId('referral_id')->nullable();
            $table->double('amount', 8, 2);
            $table->text('comment');
            $table->timestamps();
        });

        Schema::table('bonus_histories', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users');
            $table->foreign('promo_id')->references('id')->on('promos');
            $table->foreign('referral_id')->references('id')->on('users');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('bonus_histories');
    }
}

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePromoHitsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('promo_hits', function (Blueprint $table) {
            $table->id();
            $table->foreignId('code');
            $table->string('ref')->nullable();
            $table->string('ip');
            $table->integer('hits');
            $table->timestamps();
        });

        Schema::table('promo_hits', function (Blueprint $table) {
            $table->foreign('code')->references('id')->on('promos')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('promo_hits');
    }
}

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAffiliateRequestsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('affiliate_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id');
            $table->string('work_industry');
            $table->string('average_deposit');
            $table->boolean('has_office');
            $table->string('other_broker');
            $table->string('clients');
            $table->string('volume');
            $table->boolean('website');
            $table->string('partner_type');
            $table->foreignId('currency_id');
            $table->string('status');
            $table->timestamps();
        });

        Schema::table('affiliate_requests', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('currency_id')->references('id')->on('currencies')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('affiliate_requests');
    }
}

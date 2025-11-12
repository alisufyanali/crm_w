<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAffiliateAccountsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('affiliate_accounts', function (Blueprint $table) {
            $table->id();
            $table->bigInteger('account')->unsigned()->index();
            $table->foreignId('user_id');
            $table->foreignId('affiliate_group_id');
            $table->foreignId('server_id');
            $table->boolean('active')->default(0);
            $table->string('token')->nullable();
            $table->string('password');
            $table->timestamps();
        });

        Schema::table('affiliate_accounts', function (Blueprint $table) {
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');
            $table->foreign('affiliate_group_id')->references('id')->on('affiliate_groups')->onDelete('cascade');
            $table->foreign('server_id')->references('id')->on('servers')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('affiliate_accounts');
    }
}

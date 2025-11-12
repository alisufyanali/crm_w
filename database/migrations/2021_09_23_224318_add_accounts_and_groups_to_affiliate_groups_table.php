<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddAccountsAndGroupsToAffiliateGroupsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('affiliate_groups', function (Blueprint $table) {
            $table->string('groups')->after('commission')->nullable();
            $table->string('accounts')->after('commission')->nullable();

        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('affiliate_groups', function (Blueprint $table) {
             $table->dropColumn('groups');
             $table->dropColumn('accounts');
        });
    }
}

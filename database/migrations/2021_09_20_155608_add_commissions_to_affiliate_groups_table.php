<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddCommissionsToAffiliateGroupsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('affiliate_groups', function (Blueprint $table) {
            $table->double('profitloss', 8, 2)->after('deposit')->nullable();
            $table->double('deposits', 8, 2)->after('deposit')->nullable();
            $table->double('trades', 8, 2)->after('deposit')->nullable();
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
            $table->dropColumn('profitloss');
            $table->dropColumn('deposits');
            $table->dropColumn('trades');
        });
    }
}

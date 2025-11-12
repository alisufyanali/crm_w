<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

class CreateMailTemplatesTable extends Migration
{
    public function up()
    {
        Schema::create('mail_templates', function (Blueprint $table) {
            $table->increments('id');
            $table->string('mailable');
            $table->string('name');
            $table->json('subject');
            $table->json('json_template')->nullable();
            $table->json('html_template')->nullable();
            $table->json('text_template')->nullable();
            $table->timestamps();
        });
    }
}

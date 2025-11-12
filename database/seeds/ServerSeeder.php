<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ServerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
		DB::table('servers')->insert([
			'name'		=> 'MT4 Demo',
			'url'		=> 'http://192.229.22.162:8080',
			'webtrader'	=> 'https://mt4demo.tradetoolsfx.com/mt4demo/',
			'manager'	=> '3',
			'password'	=> 'passwd1',
		]);
    }
}

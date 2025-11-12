<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Server;
use App\Models\Whitelabel;
use Illuminate\Database\Seeder;

class WhitelabelSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $ttfx = new Whitelabel;
        $ttfx->name = 'TTFX';
        $ttfx->url = 'https://tradetoolsfx.com';
        $ttfx->email = 'support@tradetoolsfx.com';
        $ttfx->save();

        $products = Product::all();
        $servers = Server::all();

        $ttfx->products()->saveMany( $products );
        $ttfx->servers()->saveMany( $servers );
    }
}

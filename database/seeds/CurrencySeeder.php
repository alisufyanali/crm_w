<?php

namespace Database\Seeders;

use App\Models\Currency;
use Illuminate\Database\Seeder;

class CurrencySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {

		$usd = new Currency();
		$usd->code = 'USD';
		$usd->name = 'US dollar';
		$usd->symbol = '$';
		$usd->save();

		$eur = new Currency();
		$eur->code = 'EUR';
		$eur->name = 'European euro';
		$eur->symbol = '€';
		$eur->save();
		
		$gbp = new Currency();
		$gbp->code = 'GBP';
		$gbp->name = 'British Pound';
		$gbp->symbol = '£';
		$gbp->save();
/*
		$aud = new Currency();
		$aud->code = 'AUD';
		$aud->name = 'Australian dollar';
		$aud->symbol = '$';
		$aud->save();

		$nzd = new Currency();
		$nzd->code = 'NZD';
		$nzd->name = 'New Zealand dollar';
		$nzd->symbol = '$';
		$nzd->save();

		$cad = new Currency();
		$cad->code = 'CAD';
		$cad->name = 'Canadian dollar';
		$cad->symbol = '$';
		$cad->save();

		$jpy = new Currency();
		$jpy->code = 'JPY';
		$jpy->name = 'Japanese yen';
		$jpy->symbol = '¥';
		$jpy->save();

		$chf = new Currency();
		$chf->code = 'CHF';
		$chf->name = 'Swiss franc';
		$chf->symbol = 'Fr';

		$chf->save();


		// Crypto goes here 

		$btc = new Currency();
		$btc->code = 'BTC';
		$btc->name = 'Bitcoin';
		$btc->symbol = '₿';
		$btc->save();

		$bth = new Currency();
		$bth->code = 'BTH';
		$bth->name = 'Bitcoin Cash';
		$bth->symbol = 'BCH';
		$bth->save();

		$ltc = new Currency();
		$ltc->code = 'LTC';
		$ltc->name = 'Litecoin';
		$ltc->symbol = 'LTC';
		$ltc->save();

		$eth = new Currency();
		$eth->code = 'ETH';
		$eth->name = 'Ethereum';
		$eth->symbol = 'ETH';
		$eth->save();

		$usdt = new Currency();
		$usdt->code = 'USDT';
		$usdt->name = 'Tether';
		$usdt->symbol = 'USDT';
		$usdt->save();

*/
    }
}

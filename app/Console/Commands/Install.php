<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Illuminate\Console\Command;

class Install extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'portal:install';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Configure portal for first use after dependencies installation';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $this->info(' 🎬 Starting portal post-install');
        $this->info('--------------------------------------------------');
        $url = $this->ask('URL for Portal:');
        $name = $this->ask('Client/Whitelabel title:');
        $host = $this->ask('Database hostname, press Enter for default 127.0.0.1:') ?? '127.0.0.1';
        $port = $this->ask('Database port, press Enter for default 3306:') ?? '3306';
        $db = $this->ask('Database name:');
        $username = $this->ask('Database username:');
        $password = $this->ask('Database password:');

        $this->info('-----------------------------------');
        $this->info('| URL: ' . $url);
        $this->info('| NAME: ' . $name);
        $this->info('| DB: ' . $host . ':' . $port);
        $this->info('| USERNAME: ' . $username);
        $this->info('| PASSWORD: ' . $password);
        $this->info('-----------------------------------');


        if ($this->confirm('Apply database settings?', true)) {
            $this->info(' ⏰ Setting .env variables...');
            Artisan::call('env:set app_url ' . $url ?? '' . ' .env');
            Artisan::call('env:set app_name ' . $name ?? '' . ' .env');
            Artisan::call('env:set db_host ' . $host ?? '' . ' .env');
            Artisan::call('env:set db_port ' . $port ?? '' . ' .env');
            Artisan::call('env:set db_database ' . $db ?? '' . ' .env');
            Artisan::call('env:set db_username ' . $username ?? '' . ' .env');
            Artisan::call('env:set db_password ' . $password ?? '' . ' .env');
            Artisan::call('cache:clear');
        }
         if ($this->confirm('Build frontend?', true)) {
            $this->info(' 🛠️  Building react frontend.');
            $this->info(' Please wait, this might take a while...');
            Artisan::call('portal:build');

            exec('mkdir storage/app/promo');
            exec('mkdir storage/app/upload');
            exec('mkdir storage/app/avatar');
            exec('mkdir storage/app/locales');

            $this->info(' 🌐 Sync localization files...');
            Artisan::call('portal:l18n');
        }
        $this->info('');
        $this->info('-----------------------------------');
        $this->info('| PORTAL CONTROL COMMANDS:');
        $this->info('| 🔄 Update portal to latest version:');
        $this->info('| php artisan portal:update');
        $this->info('|');
        $this->info('| 🛠️  Build react frontend:');
        $this->info('| php artisan portal:build');
        $this->info('|');
        $this->info('| 🌐 Sync localization files:');
        $this->info('| php artisan portal:l18n');
        $this->info('-----------------------------------');
        $this->info('');
        $this->info(' ✅ Portal install complete.');
        $this->info('');
        $this->info(' ⬇️  Run migrations and seed demo data:');
        $this->info(' php artisan portal:init');


        return Command::SUCCESS;
    }
}

<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Illuminate\Console\Command;

class UpdatePortal extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'portal:update';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Update portal instance from github';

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
        $this->info('🎬 Starting portal update:');
        exec('git stash save');
        $this->info(' - Stash saved');

        $this->info('⌛ Downloading new version');
        exec('git pull origin master 2>/dev/null');
        $this->info(' - New version downloaded');

        exec('git stash apply 2>/dev/null');
        $this->info(' - Stash applied');

        $this->info('⌛ Installing dependencies');
        exec('yarn install -y 2>/dev/null && php composer.phar install -y 2>/dev/null');
        $this->info(' - Dependencies installed');

        Artisan::call('migrate');
        $this->info(' - Migrations applied');

        Artisan::call('portal:build');

        Artisan::call('portal:l18n');

        Log::info('Portal updated from CLI');
        
        $this->info('✅ Done.');

    }
}

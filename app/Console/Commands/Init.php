<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Illuminate\Console\Command;

class Init extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'portal:init';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Portal init script: migrate:fresh + db:seed';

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
        $this->info(' ⬇️ Migrate database transactions and seed data.');

        Artisan::call('migrate:fresh');
        Artisan::call('db:seed');

        return Command::SUCCESS;
    }
}

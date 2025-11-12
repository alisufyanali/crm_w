<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Illuminate\Console\Command;

class BuildFront extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'portal:build';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Build frontend part';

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
        $this->info('⌛ Build frontend part');
        exec('yarn build 2>/dev/null');
        $this->info(' - Frontend compiled');

        Artisan::call('storage:link');
        $this->info(' - Link storage folders');

        if (strtoupper(substr(PHP_OS, 0, 3)) !== 'WIN') {
            $current = get_current_user();
            $stat = stat('.env');
            $folder = getcwd();
            if($stat) {
                $group = posix_getgrgid($stat[5])['name'];
                $user = posix_getpwuid($stat[4])['name'];
            }
            if($current != $user) {
                $owner = $user . ':' . $group;
                exec('cd .. && chown -R' . $owner . ' ' . $folder . ' 2>/dev/null');
                $this->info(' - Repairing permissions');
            }
        }
        Artisan::call('telescope:publish');

        Log::info('Portal front-end build from CLI');
        $this->info('✅ Done.');
    }
}

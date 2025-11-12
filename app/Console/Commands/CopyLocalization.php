<?php

namespace App\Console\Commands;

use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Log;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Storage;

class CopyLocalization extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'portal:l18n';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Update portal l18ns';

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
        $this->info('🎬 Starting l18n update:');

        exec('cd resources/lang && ls -d */', $output);

        $folders = collect($output)->map( function ( $item ) {
           if (strlen( $item ) < 4) return rtrim($item, '/');
        })->reject(function ($value) {
            return $value === null;
        });
        $this->info(' - Copying translation files to public folder:');
        $this->output->write('   ');
        foreach($folders as $key => $folder) {
            if ( $key < (count($folders) - 1) ) {
                $dot = ', ';
            } else {
                $dot = '.';
            }
            if(!Storage::exists('locales/' . $folder)) {
                Storage::makeDirectory('locales/' . $folder, 0775, true); 
            }
            $file = '/resources/lang/' . $folder . '/translation.json';
            $dest = '/storage/app/locales/' . $folder . '/translation.json';
            Storage::createLocalDriver(['root' => base_path() ] )->copy($file, $dest);
            $this->output->write( strtoupper($folder) . $dot );
        }
        $this->output->write(PHP_EOL);

        $stat = stat('.env');
        $folder = getcwd();
        if($stat) {
            $group = posix_getgrgid($stat[5])['name'];
            $user = posix_getpwuid($stat[4])['name'];
        }
        $owner = $user . ':' . $group;
        exec('cd .. && chown -R ' . $owner . ' ' . $folder);// . ' 2>/dev/null');
        $this->info(' - Repairing permissions');
        Log::info('Portal l18ns copied from CLI');
        
        $this->info('✅ Done.');

    }
}

<?php

namespace App\Console\Commands;

use App\Models\Account;
use App\Models\AccountType;
use App\Models\Server;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;
use App\Helper\Helper;

class DeleteDemoAccounts extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'accounts:deletedemo';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Delete expired demo accounts every day at 17:00 EST';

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
        $demoType = AccountType::where('name', 'Demo')->firstOrFail();

        $demoGroups = $demoType->groups->map(function ($item) {
            return $item->id;
        });

        $time = Carbon::now()->subDays(30);

        Log::info($time);
        Log::info($demoGroups);

        $expired = Account::whereIn('group_id', $demoGroups)->where('created_at', '<', $time)->get();

        $count = count($expired);

        foreach ($expired as $account) {
            $payload = [
                'Login' => $account->account,
                'Enabled' => false
            ];

            $server = Server::findOrFail($account->server_id);

            Helper::post( $server, 'UpdateAccount', $payload );

            $account->delete();
        }

        Log::info('Expired demo accounts deleted: ' . $count);
        return 0;
    }
}

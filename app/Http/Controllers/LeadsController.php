<?php

namespace App\Http\Controllers;

use Auth;
use App\Models\User;
use App\Models\Lead;
use App\Models\LeadSource;
use App\Models\LeadStatus;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Carbon\Carbon;

class LeadsController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {   
        $request->validate([
            'offset'    => 'numeric',
            'limit'     => 'numeric',
            'from'     => 'string',
            'to'       => 'string'
        ]);

        if ($request->hasHeader('X-API-Key')) {

            $source = LeadSource::where('key', $request->header('X-API-Key'))->firstOrFail();

            if($source) {

                // Default offset = 0
                $offset = $request->offset ?? 0;

                // Default limit  = 1000
                $limit = $request->limit ?? 1000;

                // Default from date = first record in db
                if($request->filled('from')) {
                    $fromDate = Carbon::parse($request->input('from'));
                } else {
                    $oldest = Lead::oldest()->first();
                    $fromDate = $oldest->created_at;
                }

                // Default to date = today
                if($request->filled('to')) {
                    $toDate = Carbon::parse($request->input('to'));
                } else {
                    $toDate = Carbon::tomorrow();
                }

                if($request->filled('status')) {
                    $leads = Lead::where('source_id', $source->id)->where('status_id', $request->input('status'))->whereBetween('created_at', [ $fromDate, $toDate ])->skip($offset)->take($limit)->get();
                } else {
                    $leads = Lead::where('source_id', $source->id)->whereBetween('created_at', [ $fromDate, $toDate ])->skip($offset)->take($limit)->get();
                }

                $response = [
                    'data'      => $leads,
                    'offset'    => $offset,
                    'limit'     => $limit,
                    'total'     => $leads->count()
                ];

                return response()->json( $response, 200 );
            }

        } else if($request->user('api')) {
            $current = $request->user('api');
            if( $current->hasRole('admin') || $current->hasRole('manager') ) {
                $leads = Lead::with(['source', 'status'])->get();

                return response()->json( $leads, 200 );
            }
        } else {
            return response()->json( 'Not authorized', 401 );
        }
    }
    /**
	 * Get a validator for an incoming registration request.
	 *
	 * @param  array  $data
	 * @return \Illuminate\Contracts\Validation\Validator
	 */
	protected function validator(array $data)
	{
		return Validator::make($data, [
            'firstname' => 'required|string',
            'lastname'  => 'nullable|string',
			'email'     => 'required|email|unique:leads,email|unique:users,email',
            'phone'     => 'nullable',
            'password'  => 'nullable|string',
            'country'   => 'nullable|string',
            'source'    => 'nullable'
		]);
	}

    /**
     * Store a newly created resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validator = $this->validator($request->all());
        if ($validator->fails()) {
            return response()->json( $validator->messages(), 409 );
        }

        $current = $request->user('api');
        
        if( $current ) {
            if( $current->hasRole('admin') || $current->hasRole('manager') ) {
                $lead = new Lead();
                $fields = $request->only($lead->getFillable());
                $lead->fill($fields);
                $lead->source_id = $request->source;
                $lead->status_id = $request->status;
                $lead->save();

               return response()->json( [
                    'item' => $lead,
                    'message'   => 'Lead updated successfully',
                ], 200 );
            } else {
                $message = 'Not authorized';
                return response()->json( $message, 401 );
            }
        } else if ($request->hasHeader('X-API-Key')) {
            $source = LeadSource::where('key', $request->header('X-API-Key'))->firstOrFail();
            $status = LeadStatus::where('name', 'New')->first();
            $lead = new Lead();
            $lead->fill($request->all());
            $lead->source_id = $source->id;
            $lead->status_id = $status->id;
            $lead->save();

            return response()->json( [
                'item' => $lead,
                'message'   => 'Lead updated successfully',
            ], 200 );

        } else {
            $message = 'Not authorized';
            return response()->json( $message, 401 );
        }

    }

    /**
     * Display the specified resource.
     *
     * @param  \App\Models\Lead  $lead
     * @return \Illuminate\Http\Response
     */
    public function show(Request $request, Lead $lead)
    {
        if ($request->hasHeader('X-API-Key')) {

            $source = LeadSource::where('key', $request->header('X-API-Key'))->firstOrFail();

            if($source) {
                $current = Lead::find($lead->id);

                return response()->json( $current, 200); 
            }

        } else {
            return response()->json( 'Not authorized', 401 );
        }
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Lead  $lead
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Lead $lead)
    {
        if ($request->hasHeader('X-API-Key')) {

            $source = LeadSource::where('key', $request->header('X-API-Key'))->firstOrFail();

            if($source) {    
                $updated = Lead::find($lead->id);
                $updated->fill($lead->getFillable());
                $updated->save();

                return response()->json( [
                    'message'   => 'Lead updated successfully',
                    'item'      => $updated
                ], 200); 
            }

        } else if($request->user('api')) {
            $current = $request->user('api');
            if( $current->hasRole('admin') || $current->hasRole('manager') ) {
                $updated = Lead::find($lead->id);
                $fields = $request->only($updated->getFillable());
                $updated->fill($fields);
                if($request->source) $updated->source_id = $request->source;
                if($request->status) $updated->status_id = $request->status;
                $updated->save();

                $lead = Lead::find($updated->id)->with(['source', 'status'])->first();

                return response()->json( [
                    'message'   => 'Lead updated successfully',
                    'item'      => $lead
                ], 200); 
            }
        } else {
            return response()->json( 'Not authorized', 401 );
        }
    }

    /**
     * Remove the specified resource from storage.
     *
     * @param  \App\Models\Lead  $lead
     * @return \Illuminate\Http\Response
     */
    public function destroy(Lead $lead)
    {
        Lead::destroy($lead->id);

        return response()->json( [
            'message'   => 'Lead deleted successfully',
        ], 200); 
    }

    public static function matchUser(User $user)
    {
        $email = Lead::where('email', $user->email)->first();
        $phone = Lead::where('phone', $user->phone)->first();
        $lead = $email ?? $phone ?? null;
        if($lead != null) {
            $status = LeadStatus::where('name', 'registered')->first();
            $lead->status_id = $status->id;
            $lead->user_id = $user->id;
            $lead->save();
        }
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function deposit(Request $request)
    {   
        $request->validate([
            'offset'    => 'numeric',
            'limit'     => 'numeric',
            'from'     => 'string',
            'to'       => 'string'
        ]);

        if ($request->hasHeader('X-API-Key')) {

            $source = LeadSource::where('key', $request->header('X-API-Key'))->firstOrFail();

            if($source) {

                // Default offset = 0
                $offset = $request->offset ?? 0;

                // Default limit  = 1000
                $limit = $request->limit ?? 1000;

                // Default from date = first record in db
                if($request->filled('from')) {
                    $fromDate = Carbon::parse($request->input('from'));
                } else {
                    $oldest = Lead::oldest()->first();
                    $fromDate = $oldest->created_at;
                }

                // Default to date = today
                if($request->filled('to')) {
                    $toDate = Carbon::parse($request->input('to'));
                } else {
                    $toDate = Carbon::tomorrow();
                }

                $leads = Lead::where('source_id', $source->id)->whereNotNull('user_id')->get();

                $deposits = [];

                $server = Setting::where('name', 'PayPro server')->firstOrFail();
                $broker = Setting::where('name', 'PayPro whitelabel id')->firstOrFail();
                $endpoint = $server->value . '/api/deposits?server_id=' . $broker->value;

                foreach( $leads as $lead) {
                    $user = User::find($lead->user_id);
                    $accounts = $user->accounts->pluck('account')->implode(',');
                    $accountDeposits = Http::get($endpoint . '&accounts=' . $accounts)->json();
                    array_push($deposits, ...$accountDeposits);
                }
                $depositCollection = collect($deposits)->whereBetween('created_at', [ $fromDate, $toDate ])->skip($offset)->take($limit)->values();

                $response = [
                    'data'      => $depositCollection,
                    'offset'    => $offset,
                    'limit'     => $limit,
                    'total'     => $depositCollection->count()
                ];

                return response()->json( $response, 200 );
            }
        } else {
            return response()->json( 'Not authorized', 401 );
        }
    }

}

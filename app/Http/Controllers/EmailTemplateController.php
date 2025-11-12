<?php

namespace App\Http\Controllers;


use Auth;
use Illuminate\Http\Request;
use App\Helper\Helper;

use App\Models\MailTemplate;
use App\Models\User;
use App\Models\Account;
use App\Models\LiveRequest;
use App\Models\BonusHistory;
use App\Models\Deposit;
use App\Models\Upload;
use App\Models\Ticket;
use App\Models\Transfer;
use App\Models\Withdrawal;
use App\Models\AccountType;
use App\Models\Group;
use App\Models\Currency;
use App\Models\Leverage;
use App\Models\LeverageRequest;

use App\Events\AdditionalLiveAccount;
use App\Events\AdditionalLiveAccountRequest;
use App\Events\BonusAdded;
use App\Events\BonusRemoved;
use App\Events\DepositConfirmed;
use App\Events\DepositCreated;
use App\Events\LeverageRequestApproved;
use App\Events\LeverageRequestCreated;
use App\Events\LeverageRequestDenied;
use App\Events\LiveAccountRequest;
use App\Events\MarginCall;
use App\Events\NewDemoAccount;
use App\Events\NewLiveAccount;
use App\Events\PartnerApprove;
use App\Events\ResetPassword;
use App\Events\TicketCreate;
use App\Events\TicketUpdate;
use App\Events\TransferProcessed;
use App\Events\UserBaseCurrencyChanged;
use App\Events\UserDataFilled;
use App\Events\UserDeleted;
use App\Events\UserDisabled;
use App\Events\UserDocumentRejected;
use App\Events\UserDocumentsUploaded;
use App\Events\UserDocumentVerified;
use App\Events\UserEmailChanged;
use App\Events\UserKYCRejected;
use App\Events\WithdrawalApproved;
use App\Events\WithdrawalCreated;
use App\Events\WithdrawalRejected;

use App\Mails\AccessDisabledMail;
use App\Mails\AccountClosureMail;
use App\Mails\AdditionalLiveAccountMail;
use App\Mails\AdditionalLiveAccountRequestMail;
use App\Mails\BaseCurrencyChangedMail;
use App\Mails\BonusAddedMail;
use App\Mails\BonusRemovedMail;
use App\Mails\DemoAccountMail;
use App\Mails\DepositConfirmedMail;
use App\Mails\DepositCreatedMail;
use App\Mails\DepositMail;
use App\Mails\DocumentRejectedMail;
use App\Mails\EmailChangedMail;
use App\Mails\FundingInstructionsMail;
use App\Mails\InviteMail;
use App\Mails\LeverageRequestApprovedMail;
use App\Mails\LeverageRequestCreatedMail;
use App\Mails\LeverageRequestDeniedMail;
use App\Mails\LeverageRequestMail;
use App\Mails\LiveAccountMail;
use App\Mails\LiveAccountRequestMail;
use App\Mails\ManagerAccountMail;
use App\Mails\MarginCallMail;
use App\Mails\MissingDocumentsMail;
use App\Mails\PartnerApproveMail;
use App\Mails\PasswordResetMail;
use App\Mails\PendingApprovalMail;
use App\Mails\PendingVerificationMail;
use App\Mails\RejectedApplicationMail;
use App\Mails\TicketCreateMail;
use App\Mails\TicketUpdateMail;
use App\Mails\TraderAccountMail;
use App\Mails\TransferProcessedMail;
use App\Mails\WelcomeMail;
use App\Mails\WithdrawalMail;


use Illuminate\Support\Facades\Mail;

class EmailTemplateController extends Controller
{
    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
    	$templates = MailTemplate::all();
        foreach ($templates as $template) {
            $template['vars'] = $template->getVariables();
        }

    	return response()->json($templates, 200);
    }

    public function emailTest(Request $request)
    {
        if( $request->user_id ) {
            $user = User::find($request->user_id);
        } else {
            $user = Auth::user();
        }

        $request->validate([
            'id' => 'required',
        ]);

        $template = MailTemplate::find( $request->id );
        //$user = User::find(14);
        $account = Account::latest()->first();

        $liveRequest = new LiveRequest();
        $liveRequest->user_id = $user->id;
        $liveRequest->type_id = AccountType::where('name', 'Live')->first()->id;
        $liveRequest->group_id = Group::where('type', 'live')->first()->id;
        $liveRequest->currency_id = Currency::find(1)->id;
        $liveRequest->leverage_id = Leverage::find(1)->id;
        $liveRequest->password = Helper::encrypt('password');
        $liveRequest->status = 'Pending';
        $liveRequest->save();

        $bonus = new BonusHistory;
        $bonus->user_id = $user->id;
        $bonus->promo_id = $user->promos->first()->id;
        $bonus->referral_id = $user->id;
        $bonus->amount = 0;
        $bonus->comment =  'Bonus for email test';
        $bonus->save();
    
        $leverageRequest = new LeverageRequest;
        $leverageRequest->status = 'Pending';
        $leverageRequest->account()->associate( $user->accounts->first() );
        $leverageRequest->user()->associate( $user );
        $leverageRequest->leverage()->associate( Leverage::find(1) );
        $leverageRequest->save();
    
        $transfer = new Transfer;
        $transfer->user_id = $user->id;
        $transfer->amount = 0;
        $transfer->sender_id = $account->account;
        $transfer->receiver_id = $account->account;
        $transfer->sender_currency = Currency::find(1)->id;
        $transfer->receiver_currency = Currency::find(1)->id;
        $transfer->comment = 'Transfer for email test';
        $transfer->save();

        $withdrawal = new Withdrawal;


        $templates = [
            'App\Mails\AccessDisabledMail'          => new AccessDisabledMail($user),
            'App\Mails\AccountClosureMail'          => new AccountClosureMail($user),
            'App\Mails\AdditionalLiveAccountMail'   => new AdditionalLiveAccountMail(new AdditionalLiveAccount($account, 'password')),
            'App\Mails\AdditionalLiveAccountRequestMail' => new AdditionalLiveAccountRequestMail(new AdditionalLiveAccountRequest( $liveRequest )),
            'App\Mails\BaseCurrencyChangedMail'     => new BaseCurrencyChangedMail($user),
            'App\Mails\BonusAddedMail'              => new BonusAddedMail( $bonus ),
            'App\Mails\BonusRemovedMail'            => new BonusRemovedMail( $bonus ),
            'App\Mails\DemoAccountMail'             => new DemoAccountMail(new NewDemoAccount($account, 'password')),
            'App\Mails\DepositConfirmedMail'        => new DepositConfirmedMail( Deposit::latest()->first(), config('app.url') ),
            'App\Mails\DepositCreatedMail'          => new DepositCreatedMail( Deposit::latest()->first(), config('app.url') ),
            //'App\Mails\DepositMail'                 => new DepositMail(  ),
            'App\Mails\DocumentRejectedMail'        => new DocumentRejectedMail( Upload::latest()->first(), config('app.url') ),
            'App\Mails\EmailChangedMail'            => new EmailChangedMail($user),
            'App\Mails\FundingInstructionsMail'     => new FundingInstructionsMail($user),
            'App\Mails\InviteMail'                  => new InviteMail($user),
            'App\Mails\LeverageRequestApprovedMail' => new LeverageRequestApprovedMail( $leverageRequest ),
            'App\Mails\LeverageRequestCreatedMail'  => new LeverageRequestApprovedMail( $leverageRequest ),
            'App\Mails\LeverageRequestDeniedMail'   => new LeverageRequestApprovedMail( $leverageRequest ),
            'App\Mails\LeverageRequestMail'         => new LeverageRequestApprovedMail( $leverageRequest ),
            'App\Mails\LiveAccountMail'             => new LiveAccountMail(new NewLiveAccount($account, 'password')),
            'App\Mails\LiveAccountRequestMail'      => new LiveAccountRequestMail( new LiveAccountRequest( $liveRequest ) ),
            'App\Mails\ManagerAccountMail'          => new ManagerAccountMail($user),
            'App\Mails\MarginCallMail'              => new MarginCallMail($user),
            'App\Mails\MissingDocumentsMail'        => new MissingDocumentsMail($user, config('app.url')),
            'App\Mails\PartnerApproveMail'          => new PartnerApproveMail($user, 'test'),
            'App\Mails\PasswordResetMail'           => new PasswordResetMail($user, env('APP_URL')),
            'App\Mails\PendingApprovalMail'         => new PendingApprovalMail( Upload::latest()->first(), config('app.url') ),
            'App\Mails\PendingVerificationMail'     => new PendingVerificationMail($user, config('app.url')),
            'App\Mails\RejectedApplicationMail'     => new RejectedApplicationMail($user),
            'App\Mails\TicketCreateMail'            => new TicketCreateMail($user, Ticket::latest()->first(), config('app.url')),
            'App\Mails\TicketUpdateMail'            => new TicketUpdateMail($user, Ticket::latest()->first(), config('app.url')),
            //'App\Mails\TraderAccountMail'           => new TraderAccountMail(new LiveAccountRequest( $liveRequest )),
            'App\Mails\TransferProcessedMail'       => new TransferProcessedMail( $transfer ),
            'App\Mails\WelcomeMail'                 => new WelcomeMail($user),
            'App\Mails\WithdrawalMail'              => new WithdrawalMail($user, $withdrawal),
        ];

        Mail::to($user->email)
            //->bcc(env('MAIL_BCC'))
            ->send($templates[ $template->mailable ]);

        $liveRequest->delete();
        $bonus->delete();
        $leverageRequest->delete();
        $transfer->delete();
        $withdrawal->delete();

        return response()->json([
            'message'   => 'Your test email sent successfully'
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  int  $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {

        $template = MailTemplate::find( $id );

        $lang = $request->language;
        
        if( $request->subject ) $template->setTranslation('subject', $lang, $request->subject);
        
        if($request->text_template) {
            $template->setTranslation('text_template', $lang, $request->text_template);
        } else {
            $html = new \Html2Text\Html2Text($request->html_template);
            $template->setTranslation('text_template', $lang, $html->getText());
        }
        $template->setTranslation('html_template', $lang, $request->html_template);
        $template->setTranslation('json_template', $lang, $request->json_template);
        $template->enabled = $request->enabled;
        $template->save();
    }
}

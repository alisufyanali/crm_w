<?php

namespace App\Http\Controllers;

use Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\Upload;
use App\Models\User;
use App\Events\UserDocumentsUploaded;
use App\Events\UserDocumentVerified;
use App\Events\UserDocumentRejected;
use App\Http\Controllers\ManagerController;
use Illuminate\Support\Facades\Log;


class UploadController extends Controller
{
	public function index(Request $request)
	{
		if( $request->ticket_id ) {
			$uploads = Upload::where('ticket_id', $request->ticket_id)->get();
		} else {
			$user = Auth::user();
			$uploads = Upload::where('user_id', $user->id)->whereIn('type', $request->type)->get();
		}

		return response()->json($uploads, 200);
	}

	public function store(Request $request)
	{
		$this->validate($request, [
			'upload' => 'required|mimes:jpeg,png,jpg,pdf,doc,docx|max:2048',
			'type'   => 'required|in:avatar,passport,id_front,id_back,address,ticket',
			'ticket_id' => 'nullable|integer',
		]);

		$user = Auth::user();

		if( $request->hasFile('upload') ) {
			$file = $request->file('upload');
			$filename = $file->getClientOriginalName();

			if( $request->type === 'avatar' ) {
				$user->avatar = $request->file('upload')->store('avatar');
				$user->save();

				return response()->json([ 'upload' => url($user->avatar), 'message' => 'Avatar successfully uploaded' ], 200);
			} else {
				$upload = new Upload;
				$upload->name = $filename;
				$upload->type = $request->type;
				$upload->user_id = Auth::id();
				if ($request->ticket_id) $upload->ticket_id = $request->ticket_id;
				$upload->url = $request->file('upload')->store('upload');
				$upload->status = 'Pending';
				$upload->save();

				$upload['url'] = url($upload->url);

				if( $request->type === 'passport' ) {
					$user->passport = $upload->id;
					$user->save();
				} elseif( $request->type === 'id_front' ) {
					$user->id_front = $upload->id;
					$user->save();
				} elseif( $request->type === 'id_back' ) {
					$user->id_back = $upload->id;
					$user->save();
				} elseif( $request->type === 'address' ) {
					$user->proofOfAddress = $upload->id;
					$user->save();
				}

				$docsExist = $user->passport !== null && $user->id_front !== null && $user->id_back && $user->proofOfAddress !== null;

				if($docsExist) {
					event( new UserDocumentsUploaded( $user ) );
				} else {
					Log::info($user);
					Log::info($docsExist);
				}

				return response()->json( [ 
					'upload'	=> $upload,
					'message'	=> 'Congrats! Document uploaded successfully'
				], 200);
			}
		}
	}

	public function update(Request $request)
	{
		$request->validate([
			'id'		=> 'required|numeric',
			'status'	=> 'required|string',
			'comment'	=> 'string'
		]);

		$upload = Upload::findOrFail($request->id);
		$upload->status = $request->status;
		$upload->comment = $request->comment;
		$upload->save();

		if ( $upload->status === 'Rejected' ) {
			event( new UserDocumentRejected( $upload ) );
		} else if ( $upload->status === 'Verified' ) {
			event( new UserDocumentVerified( $upload ) );
		}

		$user = User::findOrFail($upload->user_id);

		$passport = Upload::where('user_id', $user->id)->where('type', 'passport')->latest()->first();
		$front = Upload::where('user_id', $user->id)->where('type', 'id_front')->latest()->first();
		$back = Upload::where('user_id', $user->id)->where('type', 'id_back')->latest()->first();
		$address = Upload::where('user_id', $user->id)->where('type', 'address')->latest()->first();

		$request->id = $user->id;

		if ( $passport != null && $front != null && $back != null && $address != null ) {
			if( ( $passport->status === 'Verified' &&
				$front->status === 'Verified' &&
				$back->status === 'Verified' &&
				$address->status === 'Verified' ) ||
			( $passport->status === 'Rejected' &&
				$front->status === 'Rejected' &&
				$back->status === 'Rejected' &&
				$address->status === 'Rejected'  ) )
			$request->status = $passport->status;
		} else {
			$request->status = 'Pending';
		}

		ManagerController::editUserStatus($request);

		$user = User::findOrFail($upload->user_id);

		$response = [
			'status'	=>	$user->status,
			'passport'	=>	$passport,
			'id_front'	=>	$front,
			'id_back'	=>	$back,
			'proofOfAddress' =>	$address,
			'message'	=> 'Upload status changed successfully'
		];

		return response()->json($response, 200);
	}

	public function destroy($id)
	{
		$upload = Upload::find( $id );

		if( $upload->user_id === Auth::user()->id ) {
			$upload->delete();
			return response()->json( null, 200 );
		} else {
			return response()->json([ 'error' => 'No rights' ], 401);
		}
	}

	public function secure(Request $request)
	{
		$user = Auth::user();
		$role = $user->roles->map(function ($role) {
		    return $role->slug;
		});

		$upload = Upload::findOrFail( $request->id );
		if ( $upload->user_id === $user->id || $role[0] === 'admin' || $role[0] === 'manager') {
			if (file_exists(storage_path('app/' . $upload->url))) {
				return response()->file(storage_path('app/' . $upload->url));
			}
		}
	}

}

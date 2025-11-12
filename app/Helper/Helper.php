<?php 

namespace App\Helper;

use App\Models\Server;
use Illuminate\Support\Facades\Http;

class Helper
{

    private static function loginServer( $server_id, $manager = null )
    {
        $server = Server::find( $server_id );
        $loginData = [];

        if( $manager !== null ) {
            $loginData['AccountId'] = $manager->account;
            $loginData['Password']  = $manager->password;
        } else {
            $loginData['AccountId'] = $server->manager;
            $loginData['Password']  = $server->password;
        }

        $response = Http::post($server->url . '/ManagerAPI/Login', $loginData);
        //dd($response->getBody()->getContents());
        $token = str_replace('"', "", $response->getBody()->getContents());

        if( $manager !== null ) {
            $manager->token = $token;
            $manager->save();
        } else {
            $server->token = $token;
            $server->save();
        }

        return $token;
    }

    public static function encrypt ( $password ) {
        $vector  = openssl_random_pseudo_bytes(openssl_cipher_iv_length('AES-256-CBC'));
        $encrypted = openssl_encrypt($password, 'AES-256-CBC', env('APP_KEY'), 0, $vector);
        return base64_encode($encrypted . '::' . $vector);
    }

    public static function decrypt ( $cipher ) {
        list($encrypted, $vector ) = array_pad(explode('::', base64_decode($cipher), 2), 2, null);
        return openssl_decrypt($encrypted, 'AES-256-CBC', env('APP_KEY'), 0, $vector);
    }

    public static function get( $server, $method )
    {
        $response = Http::withToken($server->token)->get($server->url . '/ManagerAPI/' . $method);
        $json = $response->json();
        if( isset($response['Message'])) {
            return [
                'error'      => $response['Message'],
                'message'   => $response['Message']
            ];
        } elseif( isset($response->Message) ) {
            return [
                'error'      => $response->Message,
                'message'   => $response->Message
            ];
        }
        if( $response->failed() ) {
            $token = self::loginServer( $server->id );
            $response = Http::withToken($token)->get($server->url . '/ManagerAPI/' . $method);
        }
        return $response;
    }


    public static function post( $server, $method, $body ) {
        $response = Http::withToken($server->token)->post($server->url . '/ManagerAPI/' . $method, $body);
        $json = $response->json();
        if( isset($response['Message'])) {
            return [
                'error'      => $response['Message'],
                'message'   => $response['Message']
            ];
        } elseif( isset($response->Message) ) {
            return [
                'error'      => $response->Message,
                'message'   => $response->Message
            ];
        }
        if( $response->failed() ) {
            $token = self::loginServer( $server->id );
            $response = Http::withToken($token)->post($server->url . '/ManagerAPI/' . $method, $body);
        }
        return $response;
    }

    public static function managerGet( $manager, $method )
    {
        $server = Server::findOrFail( $manager->server_id );

        $response = Http::withToken($manager->token)->get($server->url . '/ManagerAPI/' . $method);
        $json = $response->json();
        if( isset($response['Message'])) {
            return [
                'error'      => $response['Message'],
                'message'   => $response['Message']
            ];
        } elseif( isset($response->Message) ) {
            return [
                'error'      => $response->Message,
                'message'   => $response->Message
            ];
        }
        if( $response->failed() ) {
            $token = self::loginServer( $server->id, $manager );
            $response = Http::withToken($token)->get($server->url . '/ManagerAPI/' . $method);
        }
        return $response;
    }


    public static function managerPost( $manager, $method, $body ) {
        $response = Http::withToken($server->token)->post($server->url . '/ManagerAPI/' . $method, $body);
        $json = $response->json();
        if( isset($response['Message'])) {
            return [
                'error'      => $response['Message'],
                'message'   => $response['Message']
            ];
        } elseif( isset($response->Message) ) {
            return [
                'error'      => $response->Message,
                'message'   => $response->Message
            ];
        }
        if( $response->failed() ) {
            $token = self::loginServer( $server->id, $manager );
            $response = Http::withToken($token)->post($server->url . '/ManagerAPI/' . $method, $body);
        }
        return $response;
    }
}

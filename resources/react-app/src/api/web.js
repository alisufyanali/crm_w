import { create } from 'apisauce';
import Reactotron from 'reactotron-react-js';
import { objToURIParamString } from 'functions';
//const errorResponse = { error: 'Server response error' };

const development = !process.env.NODE_ENV || process.env.NODE_ENV === 'development';

const http = create ({
		baseURL: development ? "https://client.spotoptionstrading.com/api/"  : "/api/"
	}),
	token = localStorage.getItem ( 'token' ) || false;

setToken ( token );


http.addResponseTransform ( response => {
	const { data, ok, problem, status } = response;

	if ( !ok )
	{
		const  error = { ...data, problem, status },
			{ errors } = error;

		response.error = error;

		if ( errors )
		{
			Object.keys ( errors )
				.forEach ( name => {
					if ( Array.isArray ( errors[ name ] ) )
					{
						errors[ name ] = errors[ name ].join ( ' ' );
					}
				} );
		}
	}

	// let error = problem;

	// if ( status === 401 ) error = 'unauthorized';

	// if ( status === 204 )
	// {
	// 	response.data = { success: true };
	// 	return;
	// };

	// if ( !error )
	// {
	// 	if ( data.Message || !ok ) error = data.Message || 'Server response error';
	// }

	// if ( error ) response.error = error;
} );

if ( development ) http.addMonitor ( Reactotron.apisauce );


export function setToken ( token )
{
	if ( token )
	{
		http.setHeaders ({ 'Authorization': 'Bearer ' + token });

		localStorage.setItem ( 'token', token );
	}
	else
	{
		localStorage.removeItem ( 'token' );

		delete http.headers.Authorization;
	}
}

export function hasToken ()
{
	return !!http.headers.Authorization;
}

export function login ( login, password )
{
	setToken ( false );

	return http.post ( 'login', { login, password } )
		.then ( getResultHandler() )
		.then ( ({ error, result  }) => {
			if ( error )
			{
				setToken ( false );
				return { error };
			}

			setToken ( result.api_token );

			return result;
		} )
		.catch ( error => ({ error }) );
}

export function loginDirect ( account, referer )
{
	setToken ( false );

	return http.post ( 'loginDirect', { account, referer } )
		.then ( getResultHandler() )
		.then ( ({ error, result  }) => {
			if ( error )
			{
				setToken ( false );
				return { error };
			}

			setToken ( result.api_token );

			return result;
		} )
		.catch ( error => ({ error }) );
}

export function logout ()
{
	return http.post ( 'logout' )
		.then ( getResultHandler() )
		.then ( ({ error, result  }) => {
			if ( error )
			{
				setToken ( false );
				return { error };
			}

			setToken ( false );

			return { success: true };
		} )
		.catch ( error => ({ error }) );
}

export function register ( firstname, lastname, email, phone, country, currency, promocode, password )
{
	setToken ( false );

	return http.post ( 'register', { firstname, lastname, email, phone, country, currency, promocode, password } )
		.then ( getResultHandler() )
		.then ( ({ error, result }) => {
			if ( error )
			{
				setToken ( false );

				return { error };
			}

			if ( result && result.data ) setToken ( result.data.api_token );

			return { result };
		} )
		.catch ( error => ({ error }) );
}

export function changePassword ({ current_password, password })
{
	return request (
		http.post ( 'user/password/change', { current_password, password } )
	);
}

export function changeAccountPassword ({ id, current_password, password, password_confirmation })
{
	return request (
		http.post ( 'account/password/change', { id, current_password, password, password_confirmation } )
	);
}

export function emailPassword ( email )
{
	return request (
		http.post ( 'password/email', { email } )
	);
}

export function verifyEmail( email )
{
	return request (
		http.post ( 'email/verify', { email } )
	);
}

export function passwordToken ( token )
{
	return request (
		http.post ( 'password/token', { token } )
	);
}

export function passwordReset ( email, password, password_confirmation, token )
{
	return request (
		http.post ( 'password/reset', { email, password, password_confirmation, token } )
	);
}

export function upload ( upload, type, ticket_id )
{
	const headers = {
		'Content-Type': 'multipart/form-data'
	}
	const uploadItem = new FormData();
	uploadItem.set ( 'upload', upload );
	uploadItem.set ( 'type', type );
	if ( ticket_id !== undefined )
	{
		uploadItem.set ( 'ticket_id', ticket_id );
	}

	return request (
		http.post ( 'upload', uploadItem, { headers })
	);
}

export function editUpload ( values )
{
	return request (
		http.patch ( 'upload', values )
	);
}

export function updateTicket ( { id, ...values } )
{
	return request (
		http.patch ( 'ticket/' + id, values )
	);
}

export function getTicket ( id )
{
	return request (
		http.get ( 'ticket/' + id )
	);
}

export function getTickets ( values )
{
	return request (
		http.get ( 'ticket' + objToURIParamString ( values ))
	);
}

export function getUnreadTickets ()
{
	return request (
		http.get ( 'ticket/unread' )
	);
}

export function getMessages ( ticket_id )
{
	return request (
		http.get ( 'getMessages' + objToURIParamString ({ ticket_id }) )
	);
}

export function getUser ( user_id )
{
	return request (
		http.get ( 'getUser' + objToURIParamString ({ user_id }) )
	);
}

export function users ()
{
	return request (
		http.get ( 'users' )
	);
}

export function getUserStats ( id )
{
	return request (
		http.get ( 'getUserStats' + objToURIParamString ({ id }) )
	);
}

export function withdrawals ()
{
	return request (
		http.get ( 'withdrawals' )
	);
}

export function getDeposits ( server, dateFrom, dateTo )
{
	return request (
		http.get ( 'deposits' + objToURIParamString ( { serverID: server, dateFrom, dateTo } ) )
	);
}

export function getWallets ()
{
	return request (
		http.get ( 'wallet' )
	);
}

export function editWithdrawal ( { id, confirmed_amount, comment, status } )
{
	return request (
		http.patch ( 'withdrawals/' + id, { confirmed_amount, comment, status } )
	);
}

export function getAccountDeposits ( account )
{
	return request (
		http.get ( 'account/' + account + '/deposits' )
	);
}

export function getUserDeposits( login )
{
	return request (
		http.get ( 'user/' + login + '/deposits' )
	);
}

export function getAccountWithdrawals ( login, count = 100 )
{
	return request (
		http.get ( 'account/' + login + '/withdrawals' + objToURIParamString ({ count }) )
	);
}

export function getAccountTransfers ( login )
{
	return request (
		http.get ( 'account/transfers' + objToURIParamString ({ login }) )
	);
}

export function getAccountBonus ( login )
{
	return request (
		http.get ( 'account/bonuses' + objToURIParamString ({ login }) )
	);
}

export function getTransfers ()
{
	return request (
		http.get ( 'transfers' )
	);
}

export function getBonus ( user_id )
{
	return request (
		http.get ( 'bonuses' + objToURIParamString ({ user_id }) )
	);
}

export function getWebtrader ( login )
{
	return request (
		http.get ( 'webtrader' + objToURIParamString ({ login }) )
	);
}

export function getSettings ()
{
	return request (
		http.get ( 'settings' )
	);
}

export function getServers ()
{
	return request (
		http.get ( 'servers' )
	);
}

export function getInitSettings ()
{
	return request (
		http.get ( 'getInitSettings' )
	);
}

export function getRoles ()
{
	return request (
		http.get ( 'roles' )
	);
}

export function setRoles ( { user_id, roles } )
{
	return request (
		http.patch ( 'roles/' + user_id, { roles } )
	);
}

export function getPermissions ()
{
	return request (
		http.get ( 'permissions' )
	);
}

export function setPermissions ( { user_id, permissions } )
{
	return request (
		http.patch ( 'permissions/' + user_id, { permissions } )
	);
}

export function getPartners ()
{
	return request (
		http.get ( 'getPartners' )
	);
}

export function getPartnerRequests ()
{
	return request (
		http.get ( 'getPartnerRequests' )
	);
}

export function getPartnersBonus ()
{
	return request (
		http.get ( 'getPartnersBonus' )
	);
}

export function getProfile ()
{
	return request (
		http.get ( 'getProfile' )
	);
}

export function editUser ( user )
{
	return request (
		http.post ( 'editUser', user )
	);
}

export function setType ( id, type )
{
	return request (
		http.post ( 'setType', { id, type } )
	);
}

export function editUserStatus ( id, status )
{
	return request (
		http.post ( 'editUserStatus', { id, status } )
	);
}

export function editSettings ( bankData )
{
	return request (
		http.post ( 'editSettings', bankData )
	);
}

export function getUsers ( login )
{
	return request (
		http.get ( 'getUsers' + objToURIParamString ({ login }) )
	);
}

export function getAccount ( login )
{
	return request (
		http.get ( 'getAccount' + objToURIParamString ({ login }) )
	);
}

export function getAccounts ()
{
	return request(
		http.get ( 'getAccounts' )
	);
}

export function getUserAccounts ( user_id )
{
	return request (
		http.get ( 'user/accounts' + objToURIParamString ({ user_id }) )
	);
}

export function requestNewAccount ( values )
{
	return request (
		http.post ( 'account/request', values )
	);
}

export function importAccounts ( values )
{
	return request (
		http.post ( 'account/import', values )
	);
}

export function getGroups ( server_id )
{
	return request (
		http.get ( 'getGroups' + objToURIParamString ({ server_id }) )
	);
}

export function getAccountsPage ( from, count )
{
	return request (
		http.get ( 'getAccountsPage' + objToURIParamString ({ from, count }) )
	);
}

export function getTradeHistory ( login )
{
	return request (
		http.get ( 'account/history' + objToURIParamString ({ login }) + '&count=100' )
	);
}

export function getSymbols ( login )
{
	return request (
		http.get ( 'getSymbols' + objToURIParamString ({ login }) )
	);
}

export function deleteTrade ( order )
{
	return request (
		http.delete ( 'DeleteTrade', { order })
	);
}

export function closeTrade ( order )
{
	return request (
		http.post ( 'CloseTrade', { order })
	);
}

export function updateTrade ( Order, OpenPrice, ClosePrice, Volume, OpenTime, CloseTime )
{
	return request (
		http.post ( 'UpdateTrade', { Order, OpenPrice, ClosePrice, Volume, OpenTime, CloseTime })
	);
}

export function addTrade ( Login, Cmd, Symbol, OpenDate, OpenPrice, Volume )
{
	return request (
		http.post ( 'AddTrade', { Login, Cmd, Symbol, OpenDate, OpenPrice, Volume })
	);
}

export function createTicket ( values)
{
	return request (
		http.post ( 'ticket', values )
	);
}

export function sendTicketComment ( ticket_id, message )
{
	return request (
		http.post ( 'ticket/comment', { ticket_id, message })
	);
}

export function createWithdrawal ( values )
{
	return request (
		http.post ( 'withdrawal', values )
	);
}

export function changeAccountLeverage ({ account, leverage })
{
	account = parseInt ( account, 10 );
	leverage = parseInt ( leverage, 10 );

	return request (
		http.post ( 'account/leverage', { account, leverage } )
	);
}

export function leverageRequests ({ account, leverage })
{
	account = parseInt ( account, 10 );
	leverage = parseInt ( leverage, 10 );

	return request (
		http.post ( 'leverageRequests', { account, leverage } )
	);
}

export function transferFunds( values )
{
	return request (
		http.post ( 'transfer', values )
	);
}

export function downloadDocuments( id )
{
	return request(
		http.get ( 'user/' + id + '/download', 
			null,
			{ responseType: 'arraybuffer' }
		).then( ( { data, headers, ...rest } ) =>
		{
			var result = {
				data: {
					"blob": data,
					"filename": headers['content-disposition'].split('filename=')[1],
					"type": headers['content-type'],
				},
				...rest
			};
			
			return result;
		})
	);
}

export function test ( login )
{
	return request (
		http.get ( 'https://mt4.tradetoolsfx.com:8080/WebAPI/GetAccount' + objToURIParamString ({ login }) )
	);
}

export function getEmailTemplates ()
{
	return request (
		http.get ( 'emailTemplates' )
	);
}

export function getDownloads ()
{
	return request (
		http.get ( 'downloads' ),
		items => items.reduce (
			( res, item ) => ({
				...res,
				[ item.category ]: [
					...( res[ item.category ] || [] ),
					item
				]
			}),
			{}
		)
	);
}

export function checkStatus ()
{
	return request (
		http.get ( 'status/check' )
	);
}

export function getUploads ( type )
{
	return request (
		http.get ( 'upload' + objToURIParamString ({ type }) )
	);
}

export function getSecureImage ( id )
{
	return request (
		http.get ( 
			'upload/secure' + objToURIParamString ({ id }),
			null,
			{ responseType: 'blob' }
		)
	);
}

export function deleteUpload ( id )
{
	return request (
		http.delete ( 'upload/' + id )
	);
}

export function refillDemoAccount ( id )
{
	return request (
		http.post ( 'account/refill', { id } )
	);
}

export function resetAccountPassword ( id )
{
	return request (
		http.post ( 'account/reset', { id } )
	);
}

export function sendInvites ( emails )
{
	return request (
		http.post ( 'email/invite', { emails } )
	);
}

export function getPromos ()
{
	return request (
		http.get ( 'promo' )
	);
}

export function getFaq ()
{
	return request (
		http.get ( 'faqs' )
	);
}

export function getPromo ( code )
{
	return request (
		http.get ( 'promo/' + code )
	);
}

export function getRegisterPromo ( code )
{
	return request (
		http.get ( 'promo/register' + objToURIParamString ({ code }) )
	);
}

export function getSummary ()
{
	return request (
		http.get ( 'getSummary' )
	);
}

export function getCommissions ()
{
	return request (
		http.get ( 'getCommissions' )
	);
}

export function getLatestTrades ()
{
	return request (
		http.get ( 'getLatestTrades' )
	);
}

export function getDepositsCommissions ()
{
	return request (
		http.get ( 'getDepositsCommissions' )
	);
}

export function getProfitsCommissions ()
{
	return request (
		http.get ( 'getProfitsCommissions' )
	);
}

export function getSymbolsCommissions()
{
	return request (
		http.get ( 'getSymbolsCommissions' )
	);
}

export function getAccountCommissions()
{
	return request (
		http.get ( 'getAccountCommissions' )
	);
}

export function digitalCurrencies()
{
	return request (
		http.get ( 'digitalCurrencies' )
	);
}

export function joinPartner ( values )
{
	return request (
		http.post ( 'partner/join', values )
	);
}

export function editPartner ( values )
{
	return request (
		http.post ( 'partner/edit', values )
	);
}

// name*, code*, currency, country
export function createPromo ( values )
{
	return request (
		http.post ( 'promo', values )
	);
}

export function restore ( resource, id )
{
	return request (
		http.post ( resource + '/' + id + '/restore' )
	);
}

export function resource ( resource, method = 'get', params )
{
	if ( method === 'delete' || method === 'patch' )
	{
		return request (
			http[ method ] ( `${ resource }/${ params.id }`, method === 'patch' && params )
		);
	}

	return request (
		http[ method ] ( resource, params )
	);
}

function request ( promise, handleResult, handleError = error => ({ error }) )
{
	return promise.then ( getResultHandler ( handleResult ) )
		.catch ( handleError );
}

// (fn|arr|str) => obj
function getResultHandler ( fn = res => res )
{
	return ({ data, ok, problem, error }) => {
		if ( error ) throw error;

		if ( typeof fn === 'string' || Array.isArray ( fn ) )
		{
			const props = [].concat ( fn );

			fn = data => props.reduce (
				( res, prop ) => ({ ...res, [ prop ]: data[ prop ] }),
				{}
			);
		}

		const result = fn ( data );

		return { result };
	}
}

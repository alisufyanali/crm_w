import { takeLatest, put, fork, delay, select } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* error ()
{
	yield takeLatest ( actionTypes.ERROR, handleError );
}

export function* handleError ({ payload: { error: { message, status, problem }, runAlert } = {} })
{
	if ( status === 401 ) yield put ( actions.logout() );

	if ( runAlert )
	{
		yield put (
			actions.notistack (
				message || problem || 'Error',
				{
					variant: 'error',
					key: runAlert === true ? undefined : runAlert
				}
			)
		);
	}

	if ( problem === 'NETWORK_ERROR' ) yield fork ( checkStatus );
}

export function* checkStatus ()
{
	const { error } = yield api.web.checkStatus(),
		noConnection = yield select ( ({ notistack: { noConnection } }) => noConnection );

	if ( error )
	{
		if ( !noConnection )
		{
			yield put (
				actions.notistack (
					'No connection',
					{
						key: 'no-connection',
						variant: 'error',
						persist: true,
						anchorOrigin: {
							vertical: 'top',
							horizontal: 'center'
						}
					}
				)
			);
		}

		yield delay ( 1000 );

		yield fork ( checkStatus );
	}
	else yield put ( actions.notistackClose ( 'no-connection' ) );
}

import { takeLatest, put, select } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* root ()
{
	yield takeLatest ( actionTypes.ACCOUNTS_REQUEST, accountsRequest );
}

export function* accountsRequest ()
{
	const id = yield select ( st => st.user && st.user.id ),
		{ error, result = [] } = ( id !== false ? yield api.web.getUserAccounts ( id ) : { error: 'Unauthorized' } );

	if ( error ) yield put ( actions.error ( error, 'getUserAccounts' ) );

	yield put ( actions.accounts ( result ) );
}

import { all, takeEvery, put } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* auth ()
{
	yield all ([
		takeEvery ( actionTypes.LOGOUT, logout ),
		init()
	]);
}

export function logout ()
{
	api.web.setToken ( false );
}

export function* init ()
{
	if ( api.web.hasToken() )
	{
		const { error, result } = yield api.web.getUser();

		if ( error ) yield put ( actions.error ( error ) );
		else yield put ( actions.login ( result ) );
	}

	yield put ( actions.init() );
}

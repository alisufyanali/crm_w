import { takeLatest, put } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* promo ()
{
	yield takeLatest ( actionTypes.PROMOS_REQUEST, promosRequest );
}

export function* promosRequest ({ payload: { userId } })
{
	const { error, result = [] } = yield api.web.getPromos ( userId );

	if ( error ) yield put ( actions.error ( error, true ) );

	yield put ( actions.promos ( result ) );
}

import { takeLatest, put } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* settings ()
{
	yield takeLatest ( actionTypes.SETTINGS_REQUEST, settingsRequest );
}

export function* settingsRequest ()
{
	let settings;
	const { error, result } = yield api.web.getInitSettings ();

	settings = result;

	if ( error ) yield put ( actions.error ( error, 'getInitSettings' ) );

	yield put ( actions.settings ( settings ) );
}

import { takeLatest, put } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* ticket ()
{
	yield takeLatest ( actionTypes.TICKET_REQUEST, ticketRequest );
}

export function* ticketRequest ({ payload: { ticket_id } })
{
	let ticket;

	if ( ticket_id !== undefined )
	{
		const { error, result } = yield api.web.getTicket ( ticket_id );

		ticket = result;

		if ( error ) yield put ( actions.error ( error, 'getTicket' ) );
	}

	yield put ( actions.ticket ( ticket ) );
}

import { takeLatest, put, select } from 'redux-saga/effects';
import * as actionTypes from 'actionTypes';
import actions from 'actions';
import api from 'api';


export default function* tickets ()
{
	yield takeLatest ( actionTypes.TICKETS_REQUEST, ticketsRequest );
}

export function* ticketsRequest ( { payload } )
{
	const { error, result = [] } = yield api.web.getTickets( payload );

	if ( error ) yield put ( actions.error ( error, 'getTickets' ) );

	yield put ( actions.tickets ( result ) );

	const ticket = yield select ( st => st.ticket.ticket );

	yield put (
		actions.ticketRequest (
			ticket ? ticket.id : ( result[ result.length - 1 ] || {} ).id
		)
	);
}

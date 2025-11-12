import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	ticket: false,
	waiter: true
};


export const actions = createActions ({
	[ actionTypes.TICKET_REQUEST ]: ticket_id => ({ ticket_id }),
	[ actionTypes.TICKET ]: ticket => ({ ticket })
});

export default handleActions (
	{
		[ actionTypes.TICKET_REQUEST ]: state => ({ ...state, waiter: true }),
		[ actionTypes.TICKET ]: ( state, { payload: { ticket } } ) => ({ ...state, ticket, waiter: false })
	},
	defaultState
);

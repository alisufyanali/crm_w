import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	tickets: [],
	waiter: true
};


export const actions = createActions ({
	[ actionTypes.TICKETS_REQUEST ]: null,
	[ actionTypes.TICKETS ]: tickets => ({ tickets })
});

export default handleActions (
	{
		[ actionTypes.TICKETS_REQUEST ]: state => ({ ...state, waiter: true }),
		[ actionTypes.TICKETS ]: ( state, { payload: { tickets } } ) => ({ ...state, tickets, waiter: false })
	},
	defaultState
);

import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	list: [],
	waiter: true
};


export const actions = createActions ({
	[ actionTypes.ACCOUNTS_REQUEST ]: null,
	[ actionTypes.ACCOUNTS ]: list => ({ list })
});

export default handleActions (
	{
		[ actionTypes.ACCOUNTS_REQUEST ]: state => ({ ...state, waiter: true }),
		[ actionTypes.ACCOUNTS ]: ( state, { payload: { list } } ) => ({ ...state, list, waiter: false })
	},
	defaultState
);

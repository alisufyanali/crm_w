import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	promos: [],
	waiter: false
};


export const actions = createActions ({
	[ actionTypes.PROMOS_REQUEST ]: userId => ({ userId }),
	[ actionTypes.PROMOS ]: promos => ({ promos })
});

export default handleActions (
	{
		[ actionTypes.PROMOS_REQUEST ]: state => ({ ...state, waiter: true }),
		[ actionTypes.PROMOS ]: ( state, { payload: { promos } } ) => ({ ...state, promos, waiter: false })
	},
	defaultState
);

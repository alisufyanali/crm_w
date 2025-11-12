import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	waiter: true
};


export const actions = createActions ({
	[ actionTypes.SETTINGS_REQUEST ]: (settings) => ({ settings }),
	[ actionTypes.SETTINGS ]: settings => ({ settings })
});

export default handleActions (
	{
		[ actionTypes.SETTINGS_REQUEST ]: state => ({ ...state, waiter: true }),
		[ actionTypes.SETTINGS ]: ( state, { payload: { settings } } ) => ({ ...state, settings, waiter: false })
	},
	defaultState
);

import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = false;


export const actions = createActions ({
	[ actionTypes.INIT ]: null
});

export default handleActions (
	{
		[ actionTypes.INIT ]: () => true
	},
	defaultState
);

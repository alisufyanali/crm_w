import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {};


export const actions = createActions ({
	[ actionTypes.KICKOFF ]: target => target,
});

export default handleActions (
	{
		[ actionTypes.KICKOFF ]: (state, { payload: target }) => ({ ...state, [target]: !state[target] })
	},
	defaultState
);

import { createActions, handleActions, combineActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = false;


export const actions = createActions ({
	[ actionTypes.LOGIN ]: data => data,
	[ actionTypes.LOGOUT ]: null,
	[ actionTypes.SET_USER ]: data => data,
	[ actionTypes.MERGE_USER ]: data => data
});

export default handleActions (
	{
		[ combineActions ( actionTypes.LOGIN, actionTypes.SET_USER ) ]: ( state, { payload: { firstname, lastname, ...rest } }) => ({
			...rest,
			firstname,
			lastname,
			username: [ firstname, lastname ].join ( ' ' )
		}),
		[ actionTypes.MERGE_USER ]: ( state, { payload } ) => ({ ...state, ...payload }),
		[ actionTypes.LOGOUT ]: () => false
	},
	defaultState
);

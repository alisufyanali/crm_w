import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	stack: []
};


export const actions = createActions ({
	[ actionTypes.OPEN_MODAL ]: ( modalType, options = {} ) => ({
		modalType,
		options: {
			...options,
			modalKey: options.modalKey || + new Date()
		}
	}),
	[ actionTypes.CLOSE_MODAL ]: ( modalKey = 'last' ) => ({ modalKey }),
	[ actionTypes.RESET_MODAL ]: null
});

export default handleActions (
	{
		[ actionTypes.OPEN_MODAL ]: ( state, { payload } ) => ({ ...state, stack: [ payload, ...state.stack ] }),
		[ actionTypes.CLOSE_MODAL ]: ( state, { payload: { modalKey } } ) => ({
			...state,
			stack: modalKey === 'last' ? state.stack.slice ( 1 ) : state.stack.filter ( m => m.options.modalKey !== modalKey )
		}),
		[ actionTypes.RESET_MODAL ]: () => defaultState,
		[ actionTypes.LOGOUT ]: () => defaultState
	},
	defaultState
);

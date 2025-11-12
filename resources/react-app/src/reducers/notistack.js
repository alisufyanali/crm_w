import { createActions, handleActions } from 'redux-actions';
import * as actionTypes from 'actionTypes';

const defaultState = {
	snakStack: [],
	closeStack: [],
	noConnection: false
};


export const actions = createActions ({
	[ actionTypes.NOTISTACK ]: ( message, options ) => ({ message, options }),
	[ actionTypes.NOTISTACK_CLOSE ]: ( key = 'all' ) => ({ key }),
	[ actionTypes.NOTISTACK_OPENED ]: snak => ({ snak }),
	[ actionTypes.NOTISTACK_CLOSED ]: key => ({ key })
});

export default handleActions (
	{
		[ actionTypes.NOTISTACK ]: ( state, { payload } ) => ({
			...state,
			snakStack: [ payload ].concat ( state.snakStack ),
			noConnection: payload.options && payload.options.key === 'no-connection' ? true : state.noConnection
		}),
		[ actionTypes.NOTISTACK_CLOSE ]: ( state, { payload: { key } } ) => ({
			...state,
			closeStack: [ key ].concat ( state.closeStack ),
			noConnection: key === 'no-connection' ? false : state.noConnection
		}),
		[ actionTypes.NOTISTACK_OPENED ]: ( state, { payload: { snak } } ) => ({ ...state, snakStack: state.snakStack.filter ( cur => cur !== snak ) }),
		[ actionTypes.NOTISTACK_CLOSED ]: ( state, { payload: { key } } ) => ({ ...state, closeStack: state.closeStack.filter ( cur => cur !== key ) })
	},
	defaultState
);

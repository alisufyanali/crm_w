import React, { useEffect } from 'react';
import { enqueueSnackbar, closeSnackbar } from 'notistack'
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import actions from 'actions';


export default React.memo (  Notistack );

function Notistack ()
{
	const dispatch = useDispatch(),
		{ snakStack, closeStack } = useSelector ( st => st.notistack, shallowEqual );

	useEffect (
		() => {
			snakStack.forEach (
				snak => {
					const { message, options } = snak;

					enqueueSnackbar ( message, options );

					dispatch ( actions.notistackOpened ( snak ) );
				}
			);
		},
		[ snakStack, dispatch ]
	);

	useEffect (
		() => {
			closeStack.forEach (
				key => {
					closeSnackbar ( key );

					dispatch ( actions.notistackClosed ( key ) );
				}
			);
		},
		[ closeStack, dispatch ]
	);

	return null;
}

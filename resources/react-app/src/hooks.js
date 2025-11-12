import React, { useEffect, useCallback, useState, useRef, useMemo } from 'react';
import MenuItem from '@mui/material/MenuItem';
import { UploadBox, CropBox } from 'components';
import { useDispatch } from 'react-redux';
import { getCroppedImg } from 'functions';
import reduxStore from 'reduxStore';
import actions from 'actions';
import api from 'api';

const defaultObj = {};


export function useRequest ( name, onSuccess, onError, runAlert )
{
	const [ waiters, setWaiters ] = useState ( new Set() ),
		[ response, setResponse ] = useState ( defaultObj ),
		[ error, setError ] = useState ( '' ),
		didUnmount = useRef ( false ),
		waitersRef = useRef ( waiters ),
		addWaiter = useCallback (
			waiter => setWaiters (
				waiters => new Set ( waiters.add ( waiter ) )
			),
			[]
		),
		removeWaiter = useCallback (
			waiter => setWaiters (
				waiters => {
					waiters.delete ( waiter );

					return new Set ( waiters );
				}
			),
			[]
		),
		getErrorHandler = useCallback (
			waiter => error => {
				setError ( error );
				setResponse ( defaultObj );

				reduxStore.dispatch ( actions.error ( error, runAlert ) );

				if ( onError ) onError ( error );

				removeWaiter ( waiter );

				return { error };
			},
			[ runAlert, setError, setResponse, onError, removeWaiter ]
		),
		request = useCallback (
			( ...args ) => {
				const waiter = new Date();

				addWaiter ( waiter );

				return api.web[ name ]( ...args ).then ( ({ error, ...res }) => {

					if ( didUnmount.current || !waitersRef.current.has ( waiter ) ) return { error: 'Rejected' };

					removeWaiter ( waiter );

					// eslint-disable-next-line no-throw-literal
					if ( error ) throw { ...error, name, args };
					else
					{
						setError ( '' );
						setResponse ( res );

						if ( onSuccess ) onSuccess ( res );
					}

					return { error, response: res, args, name };
				} )
				.catch ( getErrorHandler ( waiter ) );
			},
			[ name, addWaiter, removeWaiter, onSuccess, getErrorHandler ]
		);

		useEffect (
			() => {
				waitersRef.current = waiters;
			},
			[ waiters ]
		);

		useEffect (
			() => () => didUnmount.current = true,
			[]
		);

		useEffect (
			() => {
				if ( typeof runAlert === 'string' )
				{
					return () => reduxStore.dispatch ( actions.notistackClose ( runAlert ) );
				}
			},
			[ runAlert ]
		);

	return [ !!waiters.size, request, error, response ];
}

export function useAutoRequest ( methodName, args = [], skipErrorAction, skipRunAlert )
{
	args = [].concat ( args );

	const [ response, setResponse ] = useState ( defaultObj ),
		[ waiter, setWaiter ] = useState ( false ),
		[ error, setError ] = useState ( false ),
		request = useCallback (
			( status, methodName, args ) => {
				if ( status.canceled ) return;

				setWaiter ( true );

				api.web[ methodName ]( ...args )
					.then ( response => {
						if ( status.canceled ) return;

						setWaiter ( false );

						if ( response.error )
						{
							setError ( response.error );
							if ( !skipErrorAction ) reduxStore.dispatch ( actions.error ( response.error, !skipRunAlert ) );
						}
						else
						{
							setResponse ( response );
							setError ( false );
						}
					} );
			},
			[ skipErrorAction, skipRunAlert ]
		),
		refreshStarterRef = useRef ( false ),
		[ refreshStarter, setRefreshStarter ] = useState ( false ),
		// Инициирует повторный запрос.
		refresh = useCallback (
			() => {
				refreshStarterRef.current = !refreshStarterRef.current;

				setRefreshStarter ( refreshStarterRef.current );
			},
			[]
		);

		useEffect (
			() => {
				const status = { canceled: false };

				request ( status, methodName, args );

				return () => status.canceled = true;
			},
			// eslint-disable-next-line react-hooks/exhaustive-deps
			[ ...args, methodName, refreshStarter ]
		);

	return useMemo (
		() => [ response, waiter, error, refresh ],
		[ response, waiter, error, refresh ]
	);
}

export function useField ( defaultValue = '', callback )
{
	const [ value, setValue ] = useState ( defaultValue ),
		handleInput = useCallback (
			({ target: { value } }) => {
				setValue ( value );

				if ( callback ) callback ( value );
			},
			[ setValue, callback ]
		);

	return [ value, handleInput ];
}

export function useDidUnmount ()
{
	const didUnmount = useRef ( false );

	useEffect (
		() => () => didUnmount.current = true,
		[]
	);

	return didUnmount;
}

export function useAction ( name )
{
	const dispatch = useDispatch();

	return useCallback (
		( ...args ) => dispatch (
			actions[ name ] ( ...args )
		),
		[ name, dispatch ]
	);
}

export function useNotistackClose ( ...args )
{
	useEffect (
		() => {
			return () => args.forEach (
				key => reduxStore.dispatch ( actions.notistackClose ( key ) )
			);
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		args
	);
}

export function useOptions ( options, labelProp = 'label', valueProp = 'value'  )
{
	return useMemo (
		() => ( options || [] ).map (
			option => (
				<MenuItem
					key={ option[ valueProp ] }
					value={ option[ valueProp ] }
				>
					{ option[ labelProp ] }
				</MenuItem>
			)
		),
		[ options, labelProp, valueProp ]
	);
}

export function useUploadBox ( { style, type, message, img, error, onDrop: callback } = defaultObj )
{
	const [ file, setFile ] = useState ( null ),
		resetFile = useCallback (
			() => setFile ( null ),
			[]
		),
		onDrop = useCallback (
			([ file ]) => {
				setFile (
					Object.assign (
						file,
						{ preview: URL.createObjectURL ( file ) }
					)
				);

				if ( callback ) callback ( type, file, resetFile );
			},
			[ type, callback, resetFile ]
		),
		renderUploadBox = useCallback (
			props => (
				<UploadBox {...{ style, type, message, img, file, error, onDrop }} { ...props } />
			),
			[ style, type, message, img, file, error, onDrop ]
		);

	useEffect (
		() => {
			if ( file )
			{
				return () => URL.revokeObjectURL ( file.preview );
			}
		},
		[ file ]
	);

	useEffect (
		() => {
			if ( img ) setFile ( null );
		},
		[ img ]
	);

	return [ renderUploadBox, file, resetFile ];
}

export function useModal ( modalType, options )
{
	const dispatch = useDispatch(),
		modalKeyRef = useRef ( + new Date() ),
		openModal = useCallback (
			() => {
				const modalKey = ( options && options.modalKey ) || + new Date();

				modalKeyRef.current = modalKey;

				dispatch ( actions.openModal ( modalType, { ...options, modalKey } ) );
			},
			// eslint-disable-next-line react-hooks/exhaustive-deps
			[ modalType, dispatch, ...Object.values ( options ) ]
		),

		closeModal = useCallback (
			() => dispatch (
				actions.closeModal ( modalKeyRef.current )
			),
			[ dispatch ]
		);

	return [ openModal, closeModal ];
}

export function useModalHooks ()
{
	const [ open, setOpen ] = useState ( false ),
		handleOpen = useCallback (
			() => setOpen ( true ),
			[]
		),
		handleClose = useCallback (
			() => setOpen ( false ),
			[]
		);

	return [ open, handleOpen, handleClose ];
}

export function useFormOptions ()
{
	const [ { result: { forms: formData = defaultObj } = {} }, waiter ] = useAutoRequest ( 'getInitSettings' ),
		country = useOptions ( formData.country ),
		products = useOptions ( formData.products ),
		currency = useOptions ( formData.currency ),
		leverage = useOptions ( formData.leverage ),
		accountType = useOptions ( formData.accountType ),
		servers = useOptions ( formData.servers ),
		affiliateGroups = useOptions ( formData.affiliateGroups ),
		getInitialValues = useCallback (
			names => names.reduce (
				( res, name ) => {
					const isArray = Array.isArray ( name ),
						values = formData[ isArray ? name[ 0 ] : name ] || [],
						value = ( values[ 0 ] || {} ).value;

					return {
						...res,
						[ isArray ? name[ 1 ] : name ]: value === undefined ? '' : value
					};
				},
				{}
			),
			[ formData ]
		);

	return [ { country, products, currency, leverage, accountType, servers, affiliateGroups }, { formData, getInitialValues, waiter } ];
}

export function useCropBox ( filename )
{
	const [ image, setImage ] = useState ( null ),
		[ crop, setCrop ] = useState ( null ),
		onImageLoaded = useCallback (
			image => setImage ( image ),
			[]
		),
		renderCropBox = useCallback (
			props => <CropBox { ...props } {...{ setCrop, onImageLoaded }} />,
			[ onImageLoaded ]
		),
		getImage = useCallback (
			() => getCroppedImg ( image, crop, filename ),
			[ image, crop, filename ]
		);

	return [ renderCropBox, getImage, !crop || !crop.width ];
}

export function useLabel ( label, name )
{
	return useMemo (
		() => label || ( name[ 0 ].toUpperCase() + name.slice ( 1 ) ),
		[ label, name ]
	);
}

export function useTitle ( name )
{
	return useMemo (
		() => name && name.slice ( -1 ) === 's' ?
				name.slice ( 0, -1 ).split(/(?=[A-Z])/).join(" ").toLowerCase()
				:
				name?.split(/(?=[A-Z])/).join(" ").toLowerCase(),
		[ name ]
	);
}
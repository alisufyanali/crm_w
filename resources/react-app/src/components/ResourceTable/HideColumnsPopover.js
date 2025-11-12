import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
	IconButton,
	Badge,
	Popover,
	FormGroup,
	FormControlLabel,
	Checkbox,
	Box,
	Typography
} from '@mui/material';
import ViewColumnIcon from '@mui/icons-material/ViewColumn';


const anchorOrigin = {
		vertical: 'top',
		horizontal: 'right'
	},
	transformOrigin = {
		vertical: 'top',
		horizontal: 'right'
	};


export default React.memo ( HideColumnsPopover );

// hiddenColumns required for re-render.
function HideColumnsPopover ({ resource, allColumns, hiddenColumns, initialHiddenColumns })
{
	const [ anchorEl, setAnchorEl ] = useState ( null ),
		onClick = useCallback (
			e => setAnchorEl ( e.currentTarget ),
			[]
		),
		onClose = useCallback (
			() => setAnchorEl ( null ),
			[]
		);

	useLocalStorageHiddenController ( resource, allColumns, hiddenColumns, initialHiddenColumns );

	return (
        <React.Fragment>
			<IconButton {...{ onClick }} size="large">
				<Badge badgeContent={ hiddenColumns.length } color="secondary">
					<ViewColumnIcon fontSize="inherit" />
				</Badge>
			</IconButton>
			<Popover
				open={ !!anchorEl }
				{...{ anchorEl, anchorOrigin, transformOrigin, onClose }}
			>
				<Box p={ 2 }>
					<FormGroup>
						{ allColumns.map ( column => column.id === 'editableCell' ? null : (
							<FormControlLabel
								key={ column.id }
								label={ typeof(column.Header) === 'string' ? <Typography>{ column.Header } </Typography> : null }
								control={
									<Checkbox
										color="primary"
										{ ...column.getToggleHiddenProps() }
									/>
								}
							>
								{ typeof(column.Header) === 'string' && column.Header }
							</FormControlLabel>
						) ) }
					</FormGroup>
				</Box>
			</Popover>
		</React.Fragment>
    );
}

function useLocalStorageHiddenController ( resource, allColumns, hiddenColumns, initialHiddenColumns )
{
	const initRef = useRef ( false ),
		allColumnsRef = useRef ( allColumns ),
		localStorageKey = `hiddenColumns-${ resource }`,
		[ applyHidden ] = useState (
			() => value => {
				const hidden = ( value || '' ).split ( ',' );


				allColumnsRef.current.forEach ( col => {
					if ( col.id === 'editableCell' ) return;

					if ( hidden.includes ( col.id ) === col.isVisible )
					{
						col.toggleHidden();
					}
				});
			},
			[]
		);

	useEffect (
		() => {
			allColumnsRef.current = allColumns;
		},
		[ allColumns ]
	);

	useEffect (
		() => {
			const value = localStorage.getItem ( localStorageKey );
			if( !value ) localStorage.setItem ( localStorageKey, initialHiddenColumns );
		},
		[ localStorageKey, initialHiddenColumns ]
	);

	useEffect (
		() => {
			const value = localStorage.getItem ( localStorageKey );

			setTimeout ( () => {
				applyHidden ( value );

				initRef.current = true;
			} );
		},
		[ localStorageKey, applyHidden ]
	);

	useEffect (
		() => {
			const listener = ({ key, oldValue, newValue }) => {
				if ( key !== localStorageKey || oldValue === newValue ) return;

				applyHidden ( newValue );
			};

			window.addEventListener ( 'storage', listener );

			return () => window.removeEventListener ( 'storage', listener );
		},
		[ localStorageKey, applyHidden ]
	);

	useEffect (
		() => {
			if ( !initRef.current ) return;

			const timer = setTimeout (
				() => {
					if ( hiddenColumns.length )
					{
						localStorage.setItem ( localStorageKey, hiddenColumns );
					}
					else localStorage.removeItem ( localStorageKey );
				},
				300
			);

			return () => clearTimeout ( timer );
		},
		[ localStorageKey, hiddenColumns ]
	);
}

import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { Waiter, NoPreview } from 'components';
import { useDispatch } from 'react-redux';
import { useRequest } from 'hooks';
import actions from 'actions';
const style = { position: 'relative', overflow: 'hidden', minHeight: 50, maxHeight: 100, maxWidth: '100%' };


export default React.memo ( StatementImage );

function StatementImage ({ id })
{
	const [ src, setSrc ] = useState ( undefined ),
		dispatch = useDispatch(),
		[ preview, setPreview ] = useState( false ),
		[ waiter, request ] = useRequest ( 'getSecureImage' );

	useEffect (
		() => {
			request ( id )
				.then ( ( { error, response: { result: blob } = {} } = {} ) => {
					if ( blob )
					{
						const reader = new FileReader();
						reader.readAsDataURL ( blob );
						reader.onloadend = function () {
							if(reader.result.split(';')[0].split(':')[1] === 'application/pdf') {
								setPreview( true );
								setSrc ( '#' );
							} else {
								setSrc ( reader.result );
							}
						}
					}
				} );
		},
		[ request, id ]
	);

	if ( !waiter && !src ) return null;
	return (
		<div className="image">
			{ src &&
				!!preview ?
					<NoPreview />
					:
					<Box 
						onClick={ () => dispatch ( actions.openModal ( 'lightbox', { src: src } ) ) }
					>
						<img style={ style } alt="" {...{ src }} />
					</Box>
			}
			{ waiter &&
				<Waiter />
			}
		</div>
	);
}

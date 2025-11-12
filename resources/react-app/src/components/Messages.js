import React, { useEffect, useRef, useState } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import { Typography, Box } from '@mui/material';
import { Avatar } from 'components';
import { useTranslation } from 'react-i18next';
import { formatDistance, parseISO } from 'date-fns';
import clsx from 'clsx';


export default function Messages ({ messages })
  {
	const classes = useStyles(),
		{ t, i18n } = useTranslation(),
		[ , setKickoff ] = useState( false ),
		ref = useRef ( null );

	useEffect (
		() => {
			if ( !ref.current ) return;
			ref.current.scrollIntoView ({ behavior: 'smooth', block: 'end' });
		},
		[ messages ]
	);

	useEffect (
		() => {
			const current = i18n.language.split ( '-' )[ 0 ];
			if ( current === 'en' )
			{
				setKickoff ( ready => !ready );
				return;
			}

			const status = {};

			return () => {
				status.rejected = true;
			};
		},
		[ i18n, t ]
	);

	return (
		<div ref={ ref } className={ classes.chat }>
			{ messages.map ( message =>
				<Box key={ message.id } className={ clsx ( classes.bubbleBox, message.type === 'trader' ? classes.bubbleReverse : null ) }>
					<Avatar
						className={ clsx ( classes.avatar, classes.bubbleBoxLeft ) }
						avatar={ message.avatar }
						name={ message.name }
						size={ 54 }
					/>
					<Box className={ clsx ( classes.bubble, message.type === 'trader' ? classes.bubbleLeft : classes.bubbleRight ) }>
						<Typography variant="subtitle2">{ message.name }:</Typography>
						{ message.message }
					</Box>
					<Box className={ classes.date }>
						<Typography variant="body2">{ formatDistance( parseISO( message.created_at ), new Date() ) }</Typography>
					</Box>
				</Box>
			) }
		</div>
	);
};


const useStyles = makeStyles ( theme => ({
	chat: {
		padding: theme.spacing ( 2 )
	},
	flex: {
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		minHeight: 300
	},
	date: {
		display: 'flex',
		alignItems: 'center'
	},
	avatar: {
		alignSelf: 'flex-end'
	},
	comment: {
		marginTop: theme.spacing ( 2 ),
		marginBottom: theme.spacing ( 2 )
	},
	bubbleBox: {
		width: '100%',
		display: 'flex',
		marginTop: theme.spacing ( 2 ),
		justifyContent: 'space-around'
	},
	bubbleReverse: {
		flexDirection: 'row-reverse'
	},
	bubbleLeft: {
		background: theme.colors.messages,
		color: theme.colors.messagesText,
		borderRadius: '18px 18px 18px 0',
		alignSelf: 'flex-start'
	},
	bubbleRight: {
		color: theme.colors.black,
		borderRadius: '18px 18px 0 18px',
		alignSelf: 'flex-end'
	},
	bubble: {
		boxShadow: '0 1px 2px 0 rgba(0,0,0,0.15)',
		display: 'inline-block',
		fontSize: 14,
		minWidth: '60%',
		maxWidth: '65%',
		overflow: 'hidden',
		position: 'relative',
		padding: 12
	},
	waiter: {
		justifyContent: 'center',
		alignItems: 'center'
	}
}) );

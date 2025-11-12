import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import { Icon } from 'components';
import { useSelector, shallowEqual } from 'react-redux';
import clsx from 'clsx';
const defaultObj = {};


export default React.memo ( Avatar );

function Avatar ({ className, size = 64, avatar: src, name })
{
	const classes = useStyles ({ size }),
		{ avatar, username } = useSelector ( st => st.user || defaultObj, shallowEqual ),
		isUser = src === undefined;
		
	return ( ( isUser && avatar !== null ) || src ?
		<img
			className={ clsx ( classes.icon, className ) }
			alt={ isUser ? username : name }
			src={ isUser ? avatar : src }
		/>
		:
		<Icon icon="profile" {...{ className, size }} />
	);
}


const useStyles = makeStyles ({
	icon: ({ size }) => ({
		height: size,
		width: size,
		borderRadius: size / 2
	})
});

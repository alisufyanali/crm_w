import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import CircularProgress from '@mui/material/CircularProgress';
import clsx from 'clsx';


export default function Waiter ({ block })
{
	const classes = useStyles();

	return (
		<React.Fragment>
			{ !block &&
				<div className={ clsx ( classes.container, classes.animate ) } />
			}
			<div className={ clsx ( classes.container, block && classes.block ) }>
				<CircularProgress />
			</div>
		</React.Fragment>
	);
}


const useStyles = makeStyles ( theme => ({
	'@keyframes pulseAnimation': {
		from: { opacity: 0 },
		to: { opacity: 1 }
	},
	container: {
		position: 'absolute',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		zIndex: 1000
	},
	block: {
		position: 'static',
		height: 100
	},
	animate: {
		background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(0,0,0,0) 80%)',
		animationName: '$pulseAnimation',
		animationDirection: 'alternate',
		animationDuration: '1s',
		animationIterationCount: 'infinite'
	}
}) );

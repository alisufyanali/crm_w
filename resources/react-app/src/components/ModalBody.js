import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import clsx from 'clsx';


export default React.memo (
	React.forwardRef ( ModalBody )
);

function ModalBody ( { className, dense, noborder, children, ...props }, ref )
{
	const classes = useStyles();

	return (
		<div
			{...{ ref }}
			className={ clsx ( classes.root, dense && classes.dense, noborder && classes.border, className ) }
			{ ...props }
		>
			{ children }
		</div>
	)
}


const useStyles = makeStyles ( theme => ({
	root: {
		position: 'absolute',
		left: '50%',
		top: '50%',
		transform: 'translate(-50%, -50%)',
		backgroundColor: theme.palette.background.paper,
		width: 600,
		boxShadow: theme.shadows[ 5 ],
		padding: theme.spacing ( 5 ),
		textAlign: 'center',
		outline: 'none',
		'&:focus': {
			outline: 'none'
		},
		'@media (max-width: 414px)': {
			width: 320
		}
	},
	dense: {
		padding: theme.spacing ( 2 ),
		textAlign: 'left',
	},
	border: {
		width: 400,
		padding: 0
	},
}) );

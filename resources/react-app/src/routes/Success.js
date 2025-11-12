import React, { useState } from 'react';
import { Modal, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalsBody, Icon } from 'components';


export default function Success({ button }) {
	const classes = useStyles(),
	// getModalStyle is not a pure function, we roll the style only on the first render
	[open, setOpen] = useState(false);

	const handleOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const body = (
		<ModalsBody dense>
			<div className={ classes.circleBox }>
				<Icon size={200} icon="deposit" className={ classes.circle } />
			</div>
			<Typography className={ classes.title } variant="h6">Thank you! Your deposit was received.</Typography>
		</ModalsBody>
	);

	return (
			<React.Fragment>
				<div className={ classes.btn } children={ button } onClick={ handleOpen } />
				<Modal
					open={open}
					onClose={handleClose}
					aria-labelledby="simple-modal-title"
					aria-describedby="simple-modal-description"
				>
					{body}
				</Modal>
			</React.Fragment>
	)
}

const useStyles = makeStyles((theme) => ({
	paper: {
		position: 'absolute',
		width: 540,
		textAlign: 'center',
		backgroundColor: theme.palette.background.paper,
		border: '2px solid #000',
		boxShadow: theme.shadows[5],
		padding: theme.spacing(2),
	},
	title: {
		fontWeight: 300,
		marginTop: theme.spacing(2),
		marginBottom: theme.spacing(2)
	},
	circle: {
		borderWidth: 7,
		borderStyle: 'solid',
		borderColor: 'transparent',
		backgroundColor: theme.colors.white,
		borderRadius: '50%',
	},
	circleBox: {
		margin: '0 auto',
		width: 214,
		height: 214,
		borderRadius: '50%',
		backgroundClip:'padding-box',
		padding: 7,
		background: theme.colors.gradient
	},
	button: {
		background: '#000'
	},
	submit: {
		alignSelf: 'center'
	},
	flex: {
		display: 'flex',
		marginBottom: theme.spacing(2)
	},
	btn: {
		display: 'inline-block',
	},
	flexEnd: {
		alignSelf: 'flex-end',
		margin: theme.spacing(2)
	},
	column: {
		display: 'flex',
		flexDirection: 'column',
		marginBottom: theme.spacing(2)
	},
	formControl: {
		margin: theme.spacing(2),
	},
	currency: {
		marginLeft: theme.spacing(1),
		alignSelf: 'center'
	}
}));
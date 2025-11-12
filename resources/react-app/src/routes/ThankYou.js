import React, { useState } from 'react';
import { Modal, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalsBody, Icon } from 'components';


export default function ThankYou({ button }) {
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
			<div className={ classes.circle }>
				<Icon size={200} icon="rocket" className={ classes.margin } />
			</div>
			<Typography className={ classes.title } variant="h6">Thank you! We will work on your request.</Typography>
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

const useStyles = makeStyles ( theme => ({
	title: {
		fontWeight: 300
	},
	circle: {
		border: '1px solid #000'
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
}) );

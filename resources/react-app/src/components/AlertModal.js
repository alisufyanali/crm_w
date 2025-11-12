import React from 'react';
import { Typography, Modal } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, Icon } from 'components';
import ColorButton from './ColorButton';


export default React.memo ( AlertModal );

function AlertModal ({ open, icon, message, button = false, buttonText, onClose })
{
	const classes = useStyles();

	return (
		<Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody>
				<Icon size={ 120 } {...{ icon }} />
				<Typography className={ classes.title } variant="h6">{ message }</Typography>
				{ button && <ColorButton color="secondary" variant="contained" onClick={ onClose }>{ buttonText }</ColorButton> }
			</ModalBody>
		</Modal>
	)
}


const useStyles = makeStyles ( theme => ({
	title: {
		marginTop: theme.spacing ( 3 ),
		marginBottom: theme.spacing ( 3 ),
		fontWeight: 'normal'
	}
}) );

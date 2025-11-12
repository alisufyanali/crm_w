import React from 'react';
import { Typography, Modal } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { ModalBody } from 'components';


export default React.memo ( TransferTermsModal );

function TransferTermsModal ({ open, icon, message, onClose })
{
	const classes = useStyles(),
		{ t } = useTranslation();

	return (
		<Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.close } onClick={ onClose }>X</div>
				<div className={ classes.padding }>
					<Typography variant="h6" color="primary" className={ classes.title }>
						{ t( 'transferModal.terms.header' ) }
					</Typography>
					<Typography variant="body2" align="left">
						{ t( 'transferModal.terms.message' ) }
					</Typography>
					<br />
					<Typography variant="body2" align="left">
						{ t( 'transferModal.terms.disclaimer' ) }
					</Typography>
				</div>
			</ModalBody>
		</Modal>
	)
}


const useStyles = makeStyles ( theme => ({
	title: {
		marginBottom: theme.spacing ( 2 ),
	},
	padding: {
		padding: theme.spacing ( 1 ),
		marginBottom: theme.spacing ( 2 )
	},
	close: {
		display: 'flex',
		justifyContent: 'flex-end',
		cursor: 'pointer'
	}
}) );

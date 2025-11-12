import React from 'react';
import { Close, InsertDriveFile } from '@mui/icons-material';
import { Modal, IconButton, Typography } from '@mui/material';
import { ModalBody, Waiter, DownloadButton } from 'components';
import makeStyles from '@mui/styles/makeStyles';


export default React.memo ( ImageModal );

function ImageModal ({ open, upload, onClose, openAnotherModal })
{
	const classes = useStyles();

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.container }>
					{ upload ?
						<React.Fragment>
							<IconButton
								className={ classes.closeButton }
								onClick={ onClose }
								color="primary"
								aria-label="Close modal"
								component="label"
							>
								<Close />
							</IconButton>
							{ ['png', 'jpg', 'jpeg'].includes( upload.url.split('.').at(-1) ) ?
								<img className={ classes.bigImage } alt={ upload.name } src={ upload.url } />
								:
								<div className={ classes.bigImage }>
									<InsertDriveFile sx={{ fontSize: 128 }} color="primary" />
									<Typography variant="h4">{ upload.url.split('.').at(-1).toUpperCase() }</Typography>
								</div>
							}
							<DownloadButton
								className={ classes.downloadButton }
								url={ upload.src }
								name={ upload.name }
							/>
						</React.Fragment>
						:
						<Waiter />
					}
				</div>
			</ModalBody>
		</Modal>
    );
}

const useStyles = makeStyles ( theme => ({
		container: {
			minHeight: 200,
		},
		title: {
			marginBottom: theme.spacing( 2 )
		},
		downloadButton: {
			position: 'absolute',
			bottom: theme.spacing ( 2 ),
			right: theme.spacing ( 2 ),
		},
		closeButton: {
			position: 'absolute',
			top: theme.spacing ( 2 ),
			right: theme.spacing ( 2 ),
		},
		bigImage: {
			width: '100%',
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'center',
			alignItems: 'center',
			overflow: 'hidden',
		},
	}) );


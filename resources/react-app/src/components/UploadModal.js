import React, { useCallback, useState } from 'react';
import { Typography, Grid, Modal, IconButton } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, Waiter, ColorButton } from 'components';
import { useRequest, useUploadBox, useCropBox } from 'hooks';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useTranslation } from 'react-i18next';


export default React.memo ( UploadModal );

function UploadModal ({ open, type, message, crop, onUpload, onError, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ error, setError ] = useState ( false ),
		onDrop = useCallback (
			() => setError ( false ),
			[]
		),
		[ UploadBox, file, resetFile ] = useUploadBox ({ type, error, onDrop }),
		[ CropBox, getCroppedImage, incomplete ] = useCropBox ( 'avatar.jpg' ),
		[ waiter, uploadRequest ] = useRequest ( 'upload', false, false, true ),
		upload = useCallback (
			file => {
				uploadRequest ( file, type )
					.then ( ( { error, response: { result } = {} } = {} ) => {
						if ( !error && result )
						{
							setError ( false );

							onClose();
							if ( onUpload ) onUpload ( result.upload );

							resetFile();

							openAnotherModal (
								'alert',
								{
									icon: 'trophy',
									message: result.message
								}
							);
						}
						else
						{
							if ( onError ) onError ( error );

							if ( error )
							{
								if ( error.errors ) setError ( Object.values ( error.errors ).join ( ' ' ) );
							}

							openAnotherModal (
								'alert',
								{
									icon: 'alert',
									message: t( 'error.tryAgain' )
								}
							);
						}
					} );
			},
			[ type, t, uploadRequest, resetFile, onClose, onUpload, onError, openAnotherModal ]
		),
		resUpload = useCallback (
			() => {
				if ( crop )
				{
					return getCroppedImage()
						.then ( upload )
						.catch ( setError );
				}
				else return upload ( file );
			},
			[ crop, file, upload, getCroppedImage ]
		),
		showCropBox = crop && file && file.preview;
		
	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody>
				<Typography variant="h5">{ t( 'uploadModal.header' ) }</Typography>
				<Typography className={ classes.uploadText } variant="subtitle1">{ message }</Typography>
				{ showCropBox ?
					<CropBox
						className={ classes.cropBox }
						src={ file.preview }
						circularCrop
						{...{ error }}
					/>
					:
					<UploadBox />
				}
				<Grid container direction="row" justifyContent="center" alignItems="center">
					<ColorButton
						color="secondary"
						variant="contained"
						disabled={ crop ? ( !showCropBox || incomplete ) : !file }
						onClick={ resUpload }>{ showCropBox ? t( 'common.save' ) : t( 'uploadModal.action' ) }
					</ColorButton>
					{ crop &&
						<IconButton
                            className={ classes.reset }
                            variant="contained"
                            disabled={ !showCropBox }
                            onClick={ resetFile }
                            size="large"
						>
								<RefreshIcon/>
						</IconButton>
					}
				</Grid>
				{ waiter &&
					<Waiter />
				}
			</ModalBody>
		</Modal>
    );
}


const useStyles = makeStyles ( theme => ({
	uploadText: {
		marginBottom: theme.spacing ( 5 )
	},
	cropBox: {
		'& .ReactCrop__child-wrapper': {
			maxWidth: 200,
			maxHeight: 200,
		},
		marginBottom: theme.spacing ( 5 )
	},
	reset: {
		marginLeft: theme.spacing ( 2 ),
		//backgroundColor: theme.palette.error.main
	}
}) );

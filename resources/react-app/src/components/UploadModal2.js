import React, { useCallback, useState } from 'react';
import { Typography, Modal, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, Waiter, ColorButton } from 'components';
import { useRequest, useUploadBox } from 'hooks';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';


export default React.memo ( UploadModal2 );

function UploadModal2 ({ open, type, message, onUpload, onError, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ errors, setErrors ] = useState ( {} ),
		onDrop = useCallback (
			type => setErrors ( errors => ({ ...errors, [ type ]: false }) ),
			[]
		),
		[ UploadBox, file ] = useUploadBox ({ type: 'id_front', error: errors[ 'id_front' ], onDrop }),
		[ UploadBox2, file2 ] = useUploadBox ({ type: 'id_back', error: errors[ 'id_back' ], onDrop }),
		[ waiter, uploadRequest ] = useRequest ( 'upload', false, false, true ),
		uploadFile = useCallback (
			( file, type ) => uploadRequest ( file, type )
				.then ( ( { error, response: { result } = {} } = {} ) => {
					if ( !error && result ) return result;
					else
					{
						if ( error.errors )
						{
							setErrors ( errors => ({
								...errors,
								[ type ]: Object.values ( error.errors ).join ( ' ' )
							}) );
						}

						throw error;
					}
				}),
			[ uploadRequest ]
		),
		upload = useCallback (
			() => Promise.all ([
				uploadFile ( file, 'id_front' ),
				uploadFile ( file2, 'id_back' )
			])
				.then ( uploads => {
					setErrors ( {} );

					if ( uploads.filter ( Boolean ).length === 2 )
					{
						onClose();
						onUpload ( uploads );

						openAnotherModal (
							'alert',
							{
								icon: 'docs',
								message: t( 'uploadModal.success' )
							}
						);
					}
					// eslint-disable-next-line no-throw-literal
					else throw { message:  t( 'uploadModal.error' ) };
				} )
				.catch ( () => {
					openAnotherModal (
						'alert',
						{
							icon: 'alert',
							message: t( 'error.tryAgain' )
						}
					);
				} ),
			[ uploadFile, t, file, file2, onClose, onUpload, openAnotherModal ]
		);

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody className={ classes.body }>
				<Grid container direction="row" justifyContent="center" alignItems="center">
					<Grid item xs={ 12 }>
						<Typography variant="h5">{ t( 'uploadModal.header' ) }</Typography>
						<Typography className={ classes.uploadText } variant="subtitle1">{ t( 'uploadModal.subtitle' ) }</Typography>
						<Grid container direction="row" justifyContent="center" alignItems="center">
							<Grid item className={ classes.uploadContainer } xs={ 4 }>
								<UploadBox />
								<Typography variant="subtitle1">{ t( 'uploadModal.front' ) }</Typography>
							</Grid>
							<Grid item xs={1} />
							<Grid item className={ classes.uploadContainer } xs={ 4 }>
								<UploadBox2 />
								<Typography variant="subtitle1">{ t( 'uploadModal.back' ) }</Typography>
							</Grid>
						</Grid>
					</Grid>
				</Grid>
				<ColorButton
					className={ classes.button }
					color="secondary"
					variant="contained"
					disabled={ !file || !file2 }
					onClick={ upload }
				>
					{ t( 'uploadModal.action' ) }
				</ColorButton>
				<Typography variant="body2">
					{ t( 'uploadModal.tips' ) }
					&nbsp;
					<Link to="#">{ t( 'uploadModal.more' ) }</Link>
				</Typography>
				{ waiter &&
					<Waiter />
				}
			</ModalBody>
		</Modal>
    );
}


const useStyles = makeStyles ( theme => ({
	body: {
		width: 800
	},
	divider: {
		alignSelf: 'stretch',
		width: 1,
		backgroundColor: theme.colors.border,
		marginLeft: -0.5,
		marginRight: -0.5
	},
	uploadText: {
		marginBottom: theme.spacing ( 5 )
	},
	uploadContainer: {
		padding: theme.spacing ( 1 )
	},
	button: {
		marginTop: theme.spacing ( 3 ),
		marginBottom: theme.spacing ( 3 )
	}
}) );

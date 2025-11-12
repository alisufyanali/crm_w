import React, { useCallback} from 'react';
import { Typography, CircularProgress } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Icon } from 'components';
import { useDropzone } from 'react-dropzone';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import actions from 'actions';
import clsx from 'clsx';


export default function UploadBox2 ({ ticket_id, onUpload })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		[ waiter, uploadRequest ] = useRequest ( 'upload', false, false, true ),
		onDrop = useCallback (
			acceptedFiles => {
				acceptedFiles.forEach ( file => {
					uploadRequest ( file, 'ticket', ticket_id )
						.then ( ( { error, response: { result } = {} } = {} ) => {
							if ( !error && result )
							{
								if ( onUpload ) onUpload ( result );

								dispatch (
									actions.ticketRequest ( ticket_id )
								);

								dispatch (
									actions.openModal (
										'alert',
										{
											icon: 'docs',
											message: t( 'uploadModal.success' )
										}
									)
								);
							}
							else
							{
								dispatch (
									actions.openModal (
										'alert',
										{
											icon: 'alert',
											message: t( 'error.tryAgain' )
										}
									)
								);
							}
						} );
				} );
			},
			[ ticket_id, t, uploadRequest, onUpload, dispatch ]
		),
		{ getRootProps, getInputProps, isDragActive } = useDropzone ({ onDrop });

	return (
		<div className={ clsx( classes.container, isDragActive || !!waiter ? classes.active : classes.box ) } { ...getRootProps() }>
			{ !waiter ?
				<React.Fragment>
					<input className={ classes.input } { ...getInputProps() } />
					<Icon className={ isDragActive ? classes.activeIcon : classes.icon } icon="upload" size={ 54 } />
					{
					isDragActive ?
						<Typography align="center" variant="body2">{ t('uploadBox.dropHere' ) }</Typography>
						:
						<React.Fragment>
							<Typography align="center" variant="body2">{ t('uploadBox.dropLabel' ) }</Typography>
							<Typography align="center" variant="body2">{ t('uploadBox.dropLabel2' ) }</Typography>
						</React.Fragment>
					}
				</React.Fragment>
				:
				<CircularProgress color="secondary" />
			}
		</div>
	)
}

const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: 112,
		outline: 'none',
		borderStyle: 'dashed',
		borderWidth: 1
	},
	activeIcon: {
		fill: theme.palette.secondary.main
	},
	icon: {
		fill: theme.colors.border
	},
	box: {
		borderColor: theme.colors.darkGrey
	},
	active: {
		borderColor: theme.palette.secondary.main
	}
}) );

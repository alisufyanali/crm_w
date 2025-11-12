import React from 'react';
import { Typography, FormHelperText } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import { Icon, NoPreview } from 'components';
import clsx from 'clsx';


export default React.memo ( UploadBox )

function UploadBox ({ style, type, img, file, error, accept = {
	'image/*': [ '.jpeg', '.png', '.jpg' ],
	'application/pdf': [ '.pdf' ],
	/*'application/vnd.openxmlformats-officedocument.wordprocessingml.document': [ '.xls', '.xlsx' ],
	'application/msword': [ '.doc', '.docx' ]*/
}, onDrop })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		{ getRootProps, getInputProps, isDragActive } = useDropzone ({ onDrop });
	
	return (
		<div className={ classes.wrapper }>
			<div className={ clsx ( classes.container, isDragActive ? classes.active : classes.box, error && classes.error, style ) } { ...getRootProps() }>
				<input { ...getInputProps() } {...{ accept }} />
				{ ( file || img ) ?
					<React.Fragment>
					{ file.type === 'application/pdf' ?
						<NoPreview />
						:
						<img
							className={ clsx ( classes.img, isDragActive && classes.activeImg ) }
							src={ file.preview || img }
							alt={ type }
						/>
					}
					</React.Fragment>
					:
					<React.Fragment>
						<Icon className={ isDragActive ? classes.activeIcon : classes.icon } icon={ type } size={ 120 } />
						{ isDragActive ?
							<Typography align="center" variant="body2">{ t('uploadBox.dropHere' ) }</Typography>
							:
							<React.Fragment>
								<Typography align="center" variant="body2">{ t('uploadBox.header' ) }</Typography>
								<Typography align="center" variant="body2">{ t('uploadBox.formats') }</Typography>
							</React.Fragment>
						}
					</React.Fragment>
				}
			</div>
			{ !!error &&
				<FormHelperText error>{ error }</FormHelperText>
			}
		</div>
	)
}


const useStyles = makeStyles ( theme => ({
	wrapper: {
		marginBottom: theme.spacing ( 5 ),
	},
	container: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: 112,
		outline: 'none',
		borderStyle: 'dashed',
		borderWidth: 1,
		padding: theme.spacing ( 2 ),
		cursor: 'pointer'
	},
	img: {
		maxWidth: 200,
		maxHeight: 200
	},
	activeImg: {
		opacity: 0.3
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
	},
	error: {
		borderColor: theme.palette.error.main
	},
}) );

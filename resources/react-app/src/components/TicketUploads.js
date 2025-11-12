import React, { useEffect, useState } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import { Typography, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import { format } from 'date-fns';
import clsx from 'clsx';


export default function UploadRow({ ticket_id }) {
	const classes = useStyles(),
	{ t } = useTranslation(),
	[ waiter, uploadsRequest ] = useRequest ( 'getUploads' ),
	[ data, setData ] = useState ( [] );

	useEffect (
		() => {
			
			uploadsRequest()
			.then ( ( { response } = {} ) => {
				!!response && setData ( response.result );
			} )
		},
		[ uploadsRequest ]
	);

	return (
		<div className={ clsx(classes.container, waiter ? classes.waiter : classes.data) }>
		{ !waiter ?
			data.map ( upload =>
				<React.Fragment>
					<div>
						<img height="75" alt={ upload.name } src={ "https://portal.zelcode.ru/" + upload.url } />
					</div>
					<div>
						<Typography variant="subtitle2">{ t('common.fileInfo') }:</Typography>
						<Typography variant="body2">{ t('common.fileName') }: { upload.name }</Typography>
						<Typography variant="body2">{ t('common.date') }: { format ( upload.created_at, 'MM/DD/YY' ) }</Typography>
					</div>
				</React.Fragment>
			)
			:
			<CircularProgress color="secondary" />
		}
		</div>
	);
};

const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		width: '100%',
		height: '100%',
		padding: theme.spacing ( 2 ),
		borderLeftWidth: 1,
		borderLeftStyle: 'solid',
		borderLeftColor: theme.colors.border
	},
	data: {
		justifyContent: 'flex-start',
		alignItems: 'flex-start'
	},
	waiter: {
		justifyContent: 'center',
		alignItems: 'center'
	}
}) );

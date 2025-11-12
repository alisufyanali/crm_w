import React, { useCallback } from 'react';
import { Typography, Modal, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, ColorButton, Waiter } from 'components';
import { useRequest } from 'hooks';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import actions from 'actions';


export default React.memo ( ApproveModal );

function ApproveModal ({ values, resource, open, refresh, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		[ waiter, request ] = useRequest ( 'resource', false, false, true ),
		onClick = useCallback (
			() => request ( resource, 'patch', values )
				.then ( ({ error, response: { result: { message } = {} } = {} }) => {
					if ( !error )
					{
						onClose();

						openAnotherModal (
							'alert',
							{ icon: 'trophy', message }
						);
						dispatch ( actions.kickoff ( 'accounts' ) );

						refresh();
						
					}
				} ),
			[ values, resource, refresh, onClose, request, dispatch, openAnotherModal ]
		);

	return (
        <Modal {...{ open, onClose }}>
			<ModalBody>
				<div className={ classes.header }>
					<Typography variant="h6">This will approve { resource?.split(/(?=[A-Z])/).join(' ').toLowerCase() } #{ values?.id }</Typography>
					<Typography variant="h6">Are you sure?</Typography>
				</div>
				<Grid container>
					<Grid item xs={ 6 }>
						<ColorButton color="primary" variant="contained" {...{ onClick }}>
							{ t('common.approve') }
						</ColorButton>
					</Grid>
					<Grid item xs={ 6 }>
						<ColorButton color="secondary" variant="contained" onClick={ onClose }>
							{ t('common.cancel') }
						</ColorButton>
					</Grid>
				</Grid>
				{ waiter &&
					<Waiter />
				}
			</ModalBody>
		</Modal>
    );
}

const useStyles = makeStyles ( theme => ({
	header: {
		marginBottom: theme.spacing( 3 )
	}
}) );


import React, { useCallback } from 'react';
import { Typography, Modal, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, ColorButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest, useTitle } from 'hooks';


export default React.memo ( DeleteModal );

function DeleteModal ({ id, resource, open, refresh, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'resource', false, false, true ),
		subresource = (resource?.match(/\//g) || []).length > 1,
		subresourceName = resource?.split('/').at(-1),
		onClick = useCallback (
			() => request ( resource, 'delete', { id } )
				.then ( ({ error, response: { result: { message } = {} } = {} }) => {
					if ( !error )
					{
						onClose();

						openAnotherModal (
							'alert',
							{ icon: resource === 'wallet' ? 'wallet' : 'trophy', message }
						);

						refresh();
					}
				} ),
			[ id, resource, refresh, onClose, request, openAnotherModal ]
		);

	return (
		<Modal {...{ open, onClose }}>
			<ModalBody>
				<div className={ classes.header }>
					<Typography variant="h6">{ t('common.willDelete') } { useTitle( subresource ? subresourceName : resource ) } #{ id }</Typography>
					<Typography variant="h6">{ t('common.sure') }</Typography>
				</div>
				<Grid container>
					<Grid item xs={ 6 }>
						<ColorButton color="primary" variant="contained" {...{ onClick }}>
							{ t('common.delete') }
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
	)
}

const useStyles = makeStyles ( theme => ({
	header: {
		marginBottom: theme.spacing( 3 )
	}
}) );


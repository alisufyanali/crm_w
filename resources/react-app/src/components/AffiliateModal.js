import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import { Modal, Grid, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, FormikSubmitButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest, useFormOptions } from 'hooks';

const inputProps = { variant: 'outlined', fullWidth: true, required: true };


export default React.memo ( AffiliateModal );

function AffiliateModal ({ refresh, open, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ formOptions,, formOptionsWaiter ] = useFormOptions(),
		[ waiter, request ] = useRequest ( 'resource', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( 'affiliateAccounts', 'post', values )
				.then ( ({ error, response: { result: { message } = {} } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						onClose();

						openAnotherModal (
							'alert',
							{ icon: 'trophy', message }
						);

						refresh();
					}
				} ),
			[ onClose, request, refresh, openAnotherModal ]
		);

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.formControl }>
					<Typography variant="h6" color="primary">{ t( 'affiliateModal.header') }</Typography>
				</div>
				<Formik
					initialValues={{ account: '', password: '', group_id: 1, server_id: 1 }}
					{...{ onSubmit }}
				>
					<Form>
						<Grid className={ classes.formControl } container spacing={ 2 }>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="account"
									label={ t( 'common.account') }
									variant="outlined"
									fullWidth
								/>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="group_id"
									label={ t( 'common.group' ) }
									select
									{ ...inputProps }
								>
									{ formOptions.affiliateGroups }
								</Field>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="server_id"
									label={ t( 'common.server' ) }
									select
									{ ...inputProps }
								>
									{ formOptions.servers }
								</Field>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="password"
									label={ t( 'common.password' ) }
									{ ...inputProps }
								/>
							</Grid>
						</Grid>
						<Grid container justifyContent="flex-end">
							<FormikSubmitButton
								target={[ 'server_id', 'group_id' ]}
								color="secondary"
							>
								{ t( 'affiliateModal.action' ) }
							</FormikSubmitButton>
						</Grid>
					</Form>
				</Formik>
				{ ( waiter || formOptionsWaiter ) &&
					<Waiter />
				}
			</ModalBody>
		</Modal>
    );
}


const useStyles = makeStyles ( theme => ({
	title: {
		margin: theme.spacing ( 1 )
	},
	formControl: {
		marginBottom: theme.spacing ( 2 )
	},
	disclaimer: {
		marginTop: theme.spacing ( 3 ),
		marginBottom: theme.spacing ( 1 )
	}
}) );

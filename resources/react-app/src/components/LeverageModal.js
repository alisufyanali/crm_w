import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import { Modal, Grid, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, ColorButton, Waiter } from 'components';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useRequest, useFormOptions } from 'hooks';
import actions from 'actions';


export default React.memo ( LeverageModal );

function LeverageModal ({ accountId, leverageId, open, thisAccount, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		accounts = useSelector ( st => st.accounts.list ),
		[ waiter, request ] = useRequest ( 'changeAccountLeverage', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result: { message, account } = {} } = {} }) => {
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

						const newAccounts = accounts.slice(),
							index = newAccounts.findIndex ( ({ Id }) => Id === values.account );

						if ( index === -1 ) console.error ( `Account ${ account.Id } not found!` );
						else if ( account ) newAccounts[ index ] = account;

						dispatch ( actions.accounts ( newAccounts ) );

						thisAccount ( newAccounts[ index ] );
					}
				} ),
			[ accounts, dispatch, thisAccount, onClose, request, openAnotherModal ]
		),
		[{ leverage }] = useFormOptions();

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.formControl }>
					<Typography variant="h6" color="primary">{ t( 'leverageModal.header') }</Typography>
				</div>
				<Formik
					initialValues={{ account: accountId, leverage: leverageId }}
					{...{ onSubmit }}
				>
					<Form>
						<Grid container spacing={ 2 }>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="account"
									label={ t( 'common.account') }
									variant="outlined"
									fullWidth
									disabled
								/>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="leverage"
									label={ t( 'profile.leverage') }
									variant="outlined"
									fullWidth
									select
								>
									{ leverage }
								</Field>
							</Grid>
						</Grid>
						<Grid container className={ classes.disclaimer }>
							{ t( 'leverageModal.disclaimer' ) }
						</Grid>
						<Grid container justifyContent="flex-end">
							<ColorButton type="submit" variant="contained" color="secondary">
								{ t( 'leverageModal.action') }
							</ColorButton>
						</Grid>
					</Form>
				</Formik>
				{ waiter &&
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

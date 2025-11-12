import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import { Modal, Grid, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, ColorButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';


export default React.memo ( PasswordModal );

function PasswordModal ({ accountId, open, refreshAccounts, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'changeAccountPassword', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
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

						refreshAccounts();
					}
				} ),
			[ onClose, request, openAnotherModal, refreshAccounts ]
		);

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.formControl }>
					<Typography variant="h6" color="primary">{ t( 'profile.changeAccountPassword' ) + ' #' + accountId }</Typography>
				</div>
				<Formik
					initialValues={{ id: accountId, /*current_password: '',*/password: '', password_confirmation: '' }}
					{...{ onSubmit }}
				>
					<Form>
						<Grid container spacing={ 2 }>
							{ /*  <Grid item xs={ 4 }>
								<Field
									component={ FormikTextField }
									name="id"
									label={ t( 'common.account' ) }
									variant="outlined"
									fullWidth
									disabled
								/>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="current_password"
									label="Current password"
									variant="outlined"
									fullWidth
								/>
							</Grid> */}
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="password"
									label={ t( 'profile.newPassword' ) }
									variant="outlined"
									fullWidth
								/>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="password_confirmation"
									label={ t( 'passwordModal.confirm' ) }
									variant="outlined"
									fullWidth
								/>
							</Grid>
						</Grid>
						<br />
						<Grid container spacing={ 2 } justifyContent="flex-end">
							<Grid container item xs={ 12 } justifyContent="flex-end">
								<ColorButton type="submit" variant="contained" color="secondary">
									{ t( 'passwordModal.action' ) }
								</ColorButton>
							</Grid>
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
	}
}) );

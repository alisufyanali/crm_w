import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import {
	Modal,
	Typography,
	Grid,
	MenuItem
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { ModalBody, FormikTextField, ColorButton, Waiter, NoWallets } from 'components';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useRequest } from 'hooks';


export default React.memo ( WithdrawalModal );

function WithdrawalModal ({ accountId, accounts, wallets, open, refreshAccounts, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		{ settings } = useSelector ( st => st.settings ),
		[ waiter, request ] = useRequest ( 'createWithdrawal', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result: { message } = {} } = {} }) => {
					if ( error )
					{
						if ( error ) setErrors ( error );
					}
					else
					{
						onClose();

						openAnotherModal (
							'alert',
							{ icon: 'trophy', message }
						);
					}

					refreshAccounts();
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
				{ wallets && wallets.length > 0  ?
					<React.Fragment>
						<div className={ classes.formControl }>
							<Typography variant="h6" color="primary">{ t( 'withdrawalModal.header' ) }</Typography>
						</div>
						<Formik
							initialValues={{
								account: accounts && accounts.filter ( ({ Id }) => Id === accountId)[0].Id,
								wallet: wallets && wallets.length > 0 && wallets[0].id }}
							{...{ onSubmit }}
						>
							{({ values }) => (
								<Form>
									<Grid container spacing={ 2 }>
										<Grid item xs={ 4 }>
											<Field
												component={ FormikTextField }
												type="number"
												name="amount"
												label={ t( 'common.amount' ) }
												variant="outlined"
												fullWidth
												InputProps={{ inputProps: { min: settings.minWithdrawal.value, max:  accounts && accounts.filter ( ({ Id }) => Id === accountId)[0].Balance } }}
											/>
										</Grid>
										<Grid item xs={ 4 }>
											<Field
												component={ FormikTextField }
												name="account"
												label={ t( 'common.account' ) }
												variant="outlined"
												fullWidth
												select
												disabled={ accounts && accounts.length > 1 ? false : true }
											>
											{ accounts && accounts.map (
												({ Id }) => <MenuItem key={ Id } value={ Id }>{ Id }</MenuItem> )
											}
											</Field>
										</Grid>
										<Grid item xs={ 4 }>
											<Field
												component={ FormikTextField }
												name="wallet"
												label={ t( 'withdrawalPreferences.wallet' ) }
												variant="outlined"
												fullWidth
												select
											>
												{ wallets && wallets.map( ({ id, name }) =>  <MenuItem key={ id } value={ id }>{ name }</MenuItem> )}
											</Field>
										</Grid>
										<Grid item xs={ 12 }>
											<Field
												component={ FormikTextField }
												name="comment"
												label={ t( 'common.comment' ) }
												variant="outlined"
												fullWidth
											/>
										</Grid>
										<Grid container item xs={ 12 } justifyContent="flex-end">
											<ColorButton type="submit" variant="contained" color="secondary">
												{ t( 'withdrawalModal.action' ) }
											</ColorButton>
										</Grid>
									</Grid>
								</Form>
							)}
						</Formik>
					</React.Fragment>
					:
					<NoWallets />
				}
				{ waiter &&
					<Waiter />
				}
			</ModalBody>
		</Modal>
	);
}


const useStyles = makeStyles ( theme => ({
	submit: {
		alignSelf: 'center'
	},
	flex: {
		display: 'flex',
		marginBottom: theme.spacing ( 2 )
	},
	currency: {
		marginLeft: theme.spacing ( 1 ),
		alignSelf: 'center'
	},
	formControl: {
		marginBottom: theme.spacing( 2 )
	}
}) );

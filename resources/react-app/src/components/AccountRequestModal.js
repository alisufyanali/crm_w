import React, { useCallback, useMemo } from 'react';
import { Formik, Form, Field } from 'formik';
import { Modal, Grid, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, FormikSubmitButton, Waiter } from 'components';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useRequest, useFormOptions } from 'hooks';
import actions from 'actions';
import * as Yup from 'yup';


const requestSchema = Yup.object().shape({
	password: Yup
		.string()
     	.min(5, 'Too Short!')
		.required('Please enter password')
		.matches(
		/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{5,})/,
		"Must contain at least 5 symbols long with lower case, upper case and digit"
		),
	});
	


export default function AccountRequestModal ({ thisAccount, open, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		accounts = useSelector ( st => st.accounts.list ),
		[ waiter, request ] = useRequest ( 'requestNewAccount', false, false, true ),
		[ options, { getInitialValues }, formOptionsWaiter ] = useFormOptions(),
		initialValues = useMemo (
			() => getInitialValues ([
				[ 'accountType', 'type' ],
				'currency',
				'leverage'
			]),
			[ getInitialValues ]
		),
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

						if ( account )
						{
							dispatch ( actions.accounts ( accounts.concat ( account ) ) );

							thisAccount ( account );
						}
					}
				} ),
			[ accounts, dispatch, thisAccount, onClose, request, openAnotherModal ]
		);

	return (
        <Modal {...{ open, onClose }}>
			<ModalBody dense>
				<Typography variant="h6" color="primary">{ t( 'accountRequest.action' ) }</Typography>
				<Formik
					{...{ initialValues }}
					validationSchema={ requestSchema }
					{...{ onSubmit }}
				>
					<Form>
						<Grid container className={ classes.selects } spacing={ 3 }>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="type"
									label={ t( 'common.type' ) }
									variant="outlined"
									fullWidth
									select
								>
									{ options.accountType }
								</Field>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="currency"
									label={ t( 'common.currency' ) }
									variant="outlined"
									fullWidth
									select
								>
									{ options.currency }
								</Field>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="leverage"
									label={ t( 'common.leverage' ) }
									variant="outlined"
									fullWidth
									select
								>
									{ options.leverage }
								</Field>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="password"
									label={ t( 'common.password' ) }
									variant="outlined"
									type="password"
									fullWidth
								/>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="product"
									label={ t( 'accountRequest.product' ) }
									variant="outlined"
									fullWidth
									select
								>
									{ options.products }
								</Field>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="reason"
									label={ t( 'accountRequest.reason' ) }
									variant="outlined"
									fullWidth
								/>
							</Grid>
						</Grid>
						<Grid container className={ classes.submit } justifyContent="flex-end">
							<FormikSubmitButton
								target={[ 'type', 'currency', 'leverage' ]}
								color="secondary"
							>
								{ t( 'accountRequest.action' ) }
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
	selects: {
		marginTop: theme.spacing ( 2 ),
		marginBottom: theme.spacing ( 2 )
	},
	currency: {
		marginLeft: theme.spacing ( 1 ),
		alignSelf: 'center'
	}
}) );

import React, { useCallback, useState } from 'react';
import { Formik, Form, Field } from 'formik';
import {
    Modal,
    Grid,
    Typography,
    FormControl,
    FormGroup,
    FormControlLabel,
    Checkbox,
    MenuItem,
    Link,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, ColorButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';


export default React.memo ( TransferModal );

function TransferModal ({ accountId, accounts, open, refreshAccounts, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ checked, setChecked ] = useState(false),
		[ waiter, request ] = useRequest ( 'transferFunds', false, false, true ),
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
					<Typography variant="h6" color="primary">{ t( 'transferModal.header') }</Typography>
					<Typography variant="subtitle1">{ t( 'transferModal.subtitle' ) }</Typography>
				</div>
				<Formik
					initialValues={{ fromAccount: accountId, toAccount: accounts && accounts.filter ( ({ Id }) => Id === accountId)[0].Id }}
					{...{ onSubmit }}
				>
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
								/>
							</Grid>
							<Grid item xs={ 4 }>
								<Field
									component={ FormikTextField }
									name="toAccount"
									label={ t( 'transferModal.to' ) }
									variant="outlined"
									fullWidth
									select
									disabled={ accounts && accounts.length > 1 ? false : true }
								>
								{ accounts && accounts.map (
									({ Id }) => Id === accountId ? null : <MenuItem key={ Id } value={ Id }>{ Id }</MenuItem> )
								}
								</Field>
							</Grid>
							<Grid item xs={ 4 }>
								<Field
									component={ FormikTextField }
									name="fromAccount"
									label={ t( 'transferModal.from' ) }
									variant="outlined"
									fullWidth
									disabled
								/>
							</Grid>
							<Grid item xs={12}>
								<FormControl variant="outlined">
									<FormGroup row>
										<FormControlLabel
											control={<Checkbox checked={ checked } onChange={ () => setChecked(!checked) } name="agreement" />}
											label={ 
												<div>
													<span>{ t( 'transferModal.terms.label' ) } </span>
													<Link onClick={ () => openAnotherModal ('terms') }>{ t( 'transferModal.terms.linkLabel' ) }</Link>
													<span>.</span>
												</div>
											}
										/>
									</FormGroup>
								</FormControl>
							</Grid>
							<Grid container item xs={ 12 } justifyContent="flex-end">
								<ColorButton type="submit" variant="contained" color="secondary" disabled={ !checked ? true : false }>
									{ t( 'transferModal.action' ) }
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
	},
}) );

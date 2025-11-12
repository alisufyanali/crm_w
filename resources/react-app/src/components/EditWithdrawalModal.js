import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import { Grid, Typography, Modal, IconButton } from '@mui/material';
import { ModalBody, FormikTextField, FormikSubmitButton, Waiter } from 'components';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { ContentCopy } from '@mui/icons-material';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest, useOptions } from 'hooks';
import { useDispatch } from 'react-redux';
import { format, parseISO } from 'date-fns';
import { useTranslation } from 'react-i18next';
import actions from 'actions';

const statuses = [
		{ 'label':'Pending', 'value': 'Pending' },
		{ 'label':'Rejected', 'value': 'Rejected' },
		{ 'label':'Processed', 'value': 'Processed' },
	];


export default React.memo ( EditWithdrawalModal );

function EditWithdrawalModal ({ open, details, data, setData, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		[ waiter, request ] = useRequest ( 'editWithdrawal', false, false, true ),
		onCopy = useCallback (
			() => dispatch ( actions.notistack ( 'Copied', { variant: 'success' } ) ),
			[ dispatch ]
		),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						const withdrawals = data.slice(),
						index = withdrawals.findIndex ( ({ id }) => id === result.id );
						withdrawals[ index ] = result;


						setData( withdrawals );
						onClose();

						openAnotherModal (
							'alert',
							{ icon: 'rocket', message: result.message }
						);
					}
				} ),
			[ data, setData, onClose, request, openAnotherModal ]
		),
		statusList = useOptions ( statuses );
	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.container }>
					{ details && 
						<Grid container spacing={ 2 }>
							<Grid item xs={ 12 }>
								<Typography variant="h6" className={ classes.title }>
									{ t('accounts.withdrawal') } #{ details.id }
								</Typography>
								<Formik
									enableReinitialize
									initialValues={{ id: details.id, date: format( parseISO( details.created_at ), 'dd/MM/yyyy HH:mm'), amount: details.amount, confirmed_amount: details.confirmed_amount || details.amount, status: details.status || 'Pending', comment: details.comment || '', wallet: details.wallet.address || '' }}
									{...{ onSubmit }}
								>
									<Form>
										<Grid container spacing={ 2 }>
											<Grid item xs={ 12 } md={ 3 }>
												<Field
													component={ FormikTextField }
													name="date"
													label={ t('common.date') }
													variant="outlined"
													fullWidth
													disabled
												/>
											</Grid>
											<Grid item xs={ 6 } md={ 3 }>
												<Field
													component={ FormikTextField }
													name="amount"
													label={ t('withdrawals.requested') + ' ' + t('common.amount') }
													variant="outlined"
													type="number"
													fullWidth
													disabled
												/>
											</Grid>
											<Grid item xs={ 12 } md={ 3 }>
												<Field
													component={ FormikTextField }
													name="confirmed_amount"
													label={ t('withdrawals.confirmedAmount') }
													variant="outlined"
													type="number"
													fullWidth
												/>
											</Grid>
											<Grid item xs={ 12 }  md={ 3 }>
												<Field
													component={ FormikTextField }
													name="status"
													label={ t('common.status') }
													variant="outlined"
													fullWidth
													select
												>
													{ statusList }
												</Field>
											</Grid>
											<Grid item xs={ 11 }>
												<Field
													component={ FormikTextField }
													name="wallet"
													label={ t('withdrawalPreferences.digitalAddress') }
													variant="outlined"
													fullWidth
													disabled
												/>
											</Grid>
											<Grid item xs={ 1 } container justifyContent="center" alignItems="center">
												<CopyToClipboard
													text={ details.wallet.address }
													{...{ onCopy }}
												>
													<IconButton aria-label="copy">
														<ContentCopy />
													</IconButton>
												</CopyToClipboard>
											</Grid>
											<Grid item xs={ 12 }>
												<Field
													component={ FormikTextField }
													name="comment"
													label={ t('common.comment') }
													variant="outlined"
													fullWidth
													multiline
													rows={ 3 }
												/>
											</Grid>
										</Grid>
										<Grid container className={ classes.submit } justifyContent="flex-end">
											<FormikSubmitButton
												target={[ 'id', 'confirmed_amount', 'status' ]}
												color="secondary"
											>
												{ t('common.submit') }
											</FormikSubmitButton>
										</Grid>
									</Form>
								</Formik>
								{ waiter &&
									<Waiter />
								}
							</Grid>
						</Grid>
					}
				</div>
			</ModalBody>
		</Modal>
    );
}

const useStyles = makeStyles ( theme => ({
		container: {
			display: 'flex',
			justifyContent: 'space-between'
		},
		title: {
			marginBottom: theme.spacing( 2 )
		},
		submit: {
			marginTop: theme.spacing( 2 )
		},
		image: {
			width: '100%',
			height: '500px'
		}
	}) );


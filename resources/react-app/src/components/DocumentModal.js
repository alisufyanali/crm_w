import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import { Grid, Typography, Modal } from '@mui/material';
import { ModalBody, StatementImage, FormikTextField, FormikSubmitButton, Waiter } from 'components';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest, useOptions } from 'hooks';
import { useTranslation } from 'react-i18next';

const statuses = [
		{ 'label':'Pending', 'value': 'Pending' },
		{ 'label':'Rejected', 'value': 'Rejected' },
		{ 'label':'Verified', 'value': 'Verified' },
	],
	label = {
		'passport': 'Passport',
		'id_front': 'ID Front side',
		'id_back': 'ID Back side',
		'address': 'Proof of address',
		'undefined': 'Not available',
	};


export default React.memo ( DocumentModal );

function DocumentModal ({ open, upload, setStats, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'editUpload', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result: { message, ...kyc } = {} } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						setStats ( stats => ({ ...stats, kyc }) );

						onClose();

						openAnotherModal (
							'alert',
							{ icon: 'docs', message }
						);
					}
				} ),
			[ setStats, onClose, request, openAnotherModal ]
		),
		status = useOptions ( statuses );

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.container }>
					{ upload && 
						<Grid container spacing={ 3 }>
							<Grid item xs={ 8 }>
								<StatementImage className={ classes.image } id={ upload.id } />
							</Grid>
							<Grid item xs={ 4 }>
								<Typography variant="h6" className={ classes.title }>
									{ label[ upload.type ] }
								</Typography>

								<Formik
									initialValues={{ id: upload.id, status: upload.status || 'Pending', comment: upload.comment || '' }}
									{...{ onSubmit }}
								>
									<Form>
										<Grid container spacing={ 3 }>
											<Grid item xs={ 12 }>
												<Field
													component={ FormikTextField }
													name="status"
													label={ t('common.status') }
													variant="outlined"
													fullWidth
													select
												>
													{ status }
												</Field>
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
												target={[ 'id', 'status', 'comment' ]}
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


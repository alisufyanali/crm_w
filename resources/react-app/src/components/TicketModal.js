import React, { useCallback } from 'react';
import { Formik, Form, Field } from 'formik';
import { Modal, Grid, Typography, MenuItem } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, ColorButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useRequest } from 'hooks';
import actions from 'actions';

const departments = [
	'Support',
	'Accounts',
	'Accounting',
	'Technical'
];


export default React.memo ( TicketModal );

function TicketModal ({ userId, open, onClose, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		[ waiter, request ] = useRequest ( 'createTicket', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result: { ticket, message } = {} } = {} }) => {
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
						dispatch ( actions.ticketsRequest () );
						dispatch ( actions.ticketRequest ( ticket ) );
					}
				} ),
			[ dispatch, request, onClose, openAnotherModal ]
		);

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<div className={ classes.formControl }>
					<Typography variant="h6" color="primary">{ t( 'ticket.header') }</Typography>
				</div>
				<Formik
					initialValues={{ user_id: userId, subject: '', department: 'Support', message: '' }}
					{...{ onSubmit }}
				>
					<Form>
						<Grid container spacing={ 2 }>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="subject"
									label={ t( 'common.subject' ) }
									variant="outlined"
									fullWidth
								/>
							</Grid>
							<Grid item xs={ 6 }>
								<Field
									component={ FormikTextField }
									name="department"
									label={ t( 'ticket.department.header' ) }
									variant="outlined"
									fullWidth
									select
								>
								{ departments && departments.map (
									( value ) => <MenuItem key={ value } value={ value }>{ t( 'ticket.department.' + value.toLowerCase() ) }</MenuItem> )
								}
								</Field>
							</Grid>
							<Grid item xs={ 12 }>
								<Field
									component={ FormikTextField }
									name="message"
									label={ t( 'common.message' ) }
									variant="outlined"
									fullWidth
								/>
							</Grid>
							<Grid container item xs={ 12 } justifyContent="flex-end">
								<ColorButton type="submit" variant="contained" color="secondary">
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
	topAlign: {
		alignItems: 'flex-start'
	}
}) );

import React, { useCallback, useEffect, useState } from 'react';
import { Formik, Form, Field } from 'formik';
import { Modal, Grid, Typography, MenuItem } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, ColorButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest, useFormOptions } from 'hooks';

const inputProps = { variant: 'outlined', fullWidth: true, required: true };

export default React.memo ( ImportModal );

function ImportModal ({ resources, open, onClose, refresh, openAnotherModal })
{
	const classes = useStyles(),
		[ groupItems, setGroupItems ] = useState([]),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'importAccounts', false, false, true ),
		[ requestWaiter, requestGroups ] = useRequest ( 'getGroups' ),
		[ formOptions,, formOptionsWaiter ] = useFormOptions(),
		[ server, setServer ] = useState( 1 ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result: { icon, message } = {} } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						onClose();

						openAnotherModal (
							'alert',
							{ icon: icon, message }
						);

						refresh();
					}
				} ),
			[ onClose, request, refresh, openAnotherModal ]
		);

		useEffect (
			() => {
				open && requestGroups ( server )
					.then ( ( { error, response } = {} ) => {
						response?.result &&
							setGroupItems ( response.result.map( ({ Name }) => 
								<MenuItem
									key={ Name }
									value={ Name }
								>
									{ Name }
								</MenuItem>
							));
					}
				)
			}, [ server, open, requestGroups ]
		);

	return (
        <Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody>
				<div className={ classes.formControl }>
					<Typography variant="h6" color="primary">{ t( 'importModal.header') }</Typography>
					<Typography variant="subtitle1">{ t( 'importModal.subtitle' ) }</Typography>
				</div>
				<Formik
					initialValues={{ server_id: server, type: 1, groups: [] }}
					{...{ onSubmit }}
				>
					<Form>
						<Grid container spacing={ 2 }>
							<Grid item xs={ 4 }>
								<Field
									component={ FormikTextField }
									name="server_id"
									label={ t( 'common.server' ) }
									select
									value={ server }
									onChange={ (e) => {
										setGroupItems([]);
										setServer(e.target.value);
									}}
									{ ...inputProps }
								>
									{ formOptions.servers }
								</Field>
							</Grid>
							<Grid item xs={ 4 }>
								<Field
									component={ FormikTextField }
									name="groups"
									label={ t( 'common.group' ) }
									select
									SelectProps={
										{ multiple: true }
									}
									{ ...inputProps }
								>
									{  groupItems }
								</Field>
							</Grid>
							<Grid item xs={ 4 }>
								<Field
									component={ FormikTextField }
									name="type"
									label={ t( 'account.accountType' ) }
									select
									{ ...inputProps }
								>
									{ formOptions.accountType }
								</Field>
							</Grid>
							
							<Grid container item xs={ 12 } justifyContent="flex-end">
								<ColorButton type="submit" variant="contained" color="secondary">
									{ t( 'importModal.action' ) }
								</ColorButton>
							</Grid>
						</Grid>
					</Form>
				</Formik>
				{ ( waiter || formOptionsWaiter || requestWaiter ) &&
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

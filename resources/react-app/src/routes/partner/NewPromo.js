import React, { useMemo, useCallback } from 'react';
import { Grid, IconButton } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Formik, Form, Field, useField } from 'formik';
import { ColorButton, FormikTextField, Waiter } from 'components';
import makeStyles from '@mui/styles/makeStyles';
import { useFormOptions, useRequest } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { generateCode } from 'functions';
import { useTranslation } from 'react-i18next';
import actions from 'actions';
import clsx from 'clsx';


export default React.memo ( NewPromo );

function NewPromo ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		navigate = useNavigate(),
		initialValues = useMemo (
			() => ({
				name: '',
				code: generateCode ( 8 ),
				currency: '',
				country: ''
			}),
			[]
		),
		[ formOptions,, formOptionsWaiter ] = useFormOptions(),
		[ waiter, request ] = useRequest ( 'createPromo', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => {
				request ( values )
					.then ( ({ error, response: { result: { message } = {} } = {} }) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else
						{
							dispatch ( actions.promosRequest() );

							navigate ( `/promo/${ values.code }` );

							setTimeout (
								() => dispatch (
									actions.openModal (
										'alert',
										{ icon: 'trophy', message }
									)
								)
							);
						}
					} );
			},
			[ navigate, request, dispatch ]
		);

	return (
		<Formik {...{ initialValues, onSubmit }}>
			<Form>
				<Grid container className={ classes.relative }>
					<Grid item className={ classes.padding } xs={ 12 } md={ 4 }>
						<div className={ classes.marginBottom }>
							<Field
								className={ classes.input }
								component={ FormikTextField }
								variant="outlined"
								name="name"
								label={ t('common.name') }
								required
								fullWidth
							/>
						</div>
						<Grid container className={ clsx ( classes.marginBottom, classes.alignCenter ) }>
							<Field
								className={ classes.input }
								component={ FormikTextField }
								variant="outlined"
								name="code"
								label={ t('common.promocode') }
								required
							/>
							<RefreshButton className={ classes.refresh } name="code" />
						</Grid>
					</Grid>
					<Grid item xs={ 12 } md={ 4 } className={ classes.padding }>
						<div className={ classes.marginBottom }>
							<Field
								className={ classes.input }
								component={ FormikTextField }
								variant="outlined"
								name="currency"
								label={ t('common.defaultCurrency') }
								select
							>
								{ formOptions.currency }
							</Field>
						</div>
						<div className={ classes.marginBottom }>
							<Field
								className={ classes.input }
								component={ FormikTextField }
								variant="outlined"
								name="country"
								label={ t('common.defaultCountry') }
								select
							>
								{ formOptions.country }
							</Field>
						</div>
					</Grid>
					<Grid item className={ classes.padding } xs={ 12 } md={ 6 }>
						<ColorButton type="submit" variant="contained" color="primary">
							{ t('partners.createPromoCode') }
						</ColorButton>
					</Grid>
					{ ( formOptionsWaiter || waiter ) &&
						<Waiter />
					}
				</Grid>
			</Form>
		</Formik>
	)
}

const useStyles = makeStyles ( theme => ({
	relative: {
		position: 'relative'
	},
	padding: {
		padding: theme.spacing ( 2 )
	},
	input: {
		minWidth: 200
	},
	marginBottom: {
		marginBottom: theme.spacing( 2 )
	},
	refresh: {
		marginLeft: theme.spacing ( 2 )
	},
	alignCenter: {
		alignItems: 'center'
	},
}) );

function RefreshButton ({ className, name })
{
	const [{ onChange }] = useField ( name ),
		onClick = useCallback (
			() => onChange ({
				target: {
					value: generateCode ( 8 ),
					name
				}
			}),
			[ name, onChange ]
		);

	return (
        <IconButton {...{ className, onClick }} size="large">
			<RefreshIcon />
		</IconButton>
    );
}

import React, { useCallback, useEffect, useRef } from 'react';
import { Paper, Grid, Typography, FormControl, FormGroup, FormControlLabel } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Formik, Form, Field } from 'formik';
import { useRequest, useAction, useFormOptions, useAutoRequest } from 'hooks';
import { ColorButton, FormikTextField, FormikCheckbox, Waiter, PhoneNumber } from 'components';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import clsx from 'clsx';

const inputProps = { variant: 'outlined', fullWidth: true, required: true };


export default React.memo ( Register );

function Register ({ referral })
{
	const classes = useStyles(),
		[ waiter, request ] = useRequest ( 'register', false, false, true ),
		dispatchLogin = useAction ( 'login' ),	
		{ t } = useTranslation(),
		location = useLocation(),
		innerRef = useRef(),
		requiredProps = {
			required: true,
			validate: value => value ? undefined : 'Required'
		},
		{ settings } = useSelector ( st => st.settings ),
		params = new URLSearchParams(location.search),
		promocode = params.get('code'),
		[ { result: promo = [] } ] = useAutoRequest ( 'getRegisterPromo', [ promocode ] ),
		initialValues = { firstname: '', lastname: '', email: '', phone: '', password: '', country: '', currency: 1, promocode: promocode, end: false },
		onSubmit = useCallback (
			( { firstname, lastname, email, phone, country, currency, promocode, password }, { setErrors } ) => {
				request ( firstname, lastname, email, phone, country, currency, promocode, password )
					.then ( ( { error, response: { result: { data } = {} } = {} } = {} ) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else dispatchLogin ( data );
					} )
			},
			[ request, dispatchLogin ]
		),
		[ formOptions,, formOptionsWaiter ] = useFormOptions();
	const nameField = false, isPhoneEnabled = settings?.portal.phone ?? true;
	
	useEffect (
		() => {
			if (innerRef.current && promocode) {
				innerRef.current.setFieldValue(
					"country",
					promo.country
				);
				innerRef.current.setFieldValue(
					"currency",
					promo.currency
				);
			}
		},
		[ promo, promocode ]
	);

	useEffect (
		() => {
			if (innerRef.current && settings && settings.country) {
				innerRef.current.setFieldValue(
					"country",
					settings.country
				);
			}
		},
		[ settings ]
	);


	return (
        <Grid container className={ classes.container }>
			<Grid item md={ 4 } sm={ 8 } xs={ 12 }>
				<Typography className={ classes.header } variant="h5" component="h5">
					{ t( 'register.header' ) }
				</Typography>
				<Paper className={ classes.padding }>
					<Formik {...{ innerRef, initialValues, onSubmit }}>
						{ ({ values }) => (
							<Form className={ classes.margin }>
								<Grid container alignItems="flex-end" spacing={ 2 }>
									{ nameField ?
										<Grid item xs={ 12 }>
											<Field
												component={ FormikTextField }
												name="firstname"
												label={ t( 'profile.firstname' ) }
												{ ...inputProps }
											/>
										</Grid>
										:
										<React.Fragment>
											<Grid item xs={ 12 } md={ 6 }>
												<Field
													component={ FormikTextField }
													name="firstname"
													label={ t( 'profile.firstname' ) }
													{ ...inputProps }
												/>
											</Grid>
											<Grid item xs={ 12 } md={ 6 }>
												<Field
													component={ FormikTextField }
													name="lastname"
													label={ t( 'profile.lastname' ) }
													{ ...inputProps }
												/>
											</Grid>
										</React.Fragment>
									}
									<Grid item xs={ 12 }>
										<Field
											component={ FormikTextField }
											name="email"
											label={ t( 'register.yourEmail' ) }
											{ ...inputProps }
										/>
									</Grid>
									<Grid item xs={ 12 }>
										<Field
											component={ FormikTextField }
											name="password"
											label={ t( 'register.choosePassword' ) }
											{ ...inputProps }
											type="password"
										/>
									</Grid>
									<Grid item xs={ 12 } md={ 6 }>
										<Field
											component={ FormikTextField }
											name="country"
											label={ t( 'profile.country' ) }
											select
											{ ...inputProps }
										>
											{ formOptions.country }
										</Field>
									</Grid>
									<Grid item xs={ 12 } md={ 6 }>
										<Field
											component={ FormikTextField }
											name="currency"
											label={ t( 'profile.currency' ) }
											select
											{ ...inputProps }
										>
											{ formOptions.currency }
										</Field>
									</Grid>
									{ isPhoneEnabled &&
										<React.Fragment>
											<Grid item xs={ 12 } md={ 6 }>
												{ settings &&  settings.country && settings.forms.country &&
													<Field
														component={ PhoneNumber }
														name="phone"
														label={ t( 'profile.mobile' ) }
														defaultCountry={ settings.country.toLowerCase() }
														countries={ settings?.forms?.country.map( (item) => item.value.toLowerCase() ) }
														{ ...inputProps }
													/>
												}
											</Grid>
											<Grid item xs={ 12 } md={ 6 }>
												<Field
													component={ FormikTextField }
													name="promocode"
													label={ t( 'common.promocode' ) }
													{ ...inputProps }
													disabled={ !!promocode ? true : false }
													required={ false }
												/>
											</Grid>
										</React.Fragment>
									}
								</Grid>
								<Grid container justifyContent={ 'flex-start' } className={ classes.marginTop }>
									<Grid item xs={ 12 }>
										<FormControl component="fieldset">
											<FormGroup row aria-label="position">
												{ settings?.links &&
													<FormControlLabel
														labelPlacement="end"
														label={<div>{ t('profile.agreement') } <a target="_blank" rel="noopener noreferrer" className={ classes.link } href={ settings.links.terms ?? '' }>{ t('profile.terms') }</a> { t('profile.and') } <a target="_blank" rel="noopener noreferrer" className={ classes.link } href={ settings.links.privacy ?? '' }>{ t('profile.privacy') }</a>.</div>}
														className={ classes.topAlign }
														control={
															<Field
																name="end"
																color="primary"
																component={ FormikCheckbox }
																{ ...requiredProps }
															/>
														}
													/>
												}
											</FormGroup>
										</FormControl>
									</Grid>
								</Grid>
								<Grid container className={ classes.buttonContainer } justifyContent={ !isPhoneEnabled ? 'space-between' : 'flex-end' }>
									{ !isPhoneEnabled &&
										<Grid item xs={ 12 } md={ 4 }>
											<Field
												component={ FormikTextField }
												name="promocode"
												label={ t( 'common.promocode' ) }
												{ ...inputProps }
												disabled={ !!promocode ? true : false }
												required={ false }
												size="small"
											/>
										</Grid>
									}
									<Grid item xs={ 12 } md={ !isPhoneEnabled ? 6 : 12 }>
										<ColorButton
											type="submit"
											variant="contained"
											color="secondary"
											size="large"
											disabled={ !values.end }
											fullWidth
										>
											{ t( 'register.action' ) }
										</ColorButton>
									</Grid>
								</Grid>
							</Form>
						)}
					</Formik>
				</Paper>
				<Typography variant="h6" className={ classes.signup }>
					{ t( 'register.alreadyRegistered' ) }
					<Link className={ clsx([ classes.link, classes.white ]) } to="/login">
						{ t( 'register.logIn' ) }
					</Link>
				</Typography>
				{ ( waiter || formOptionsWaiter ) &&
					<Waiter />
				}
			</Grid>
		</Grid>
    );
}


const useStyles = makeStyles ( theme => ({
	container: {
		alignItems: 'center',
		justifyContent: 'center',
		flex: 1,
		minHeight: 'calc(100vh - 264px)'
	},
	margin: {
		margin: theme.spacing ( 2 )
	},
	padding: {
		padding: theme.spacing ( 1 )
	},
	link: {
		textDecoration: 'none',
	},
	header: {
		marginTop: theme.spacing ( 2 ),
		marginBottom: theme.spacing ( 3 ),
		color: theme.colors.white,
		fontWeight: 300,
		textAlign: 'center'
	},
	buttonContainer: {
		marginTop: 20
	},
	signup: {
		display: 'flex',
		justifyContent: 'space-around',
		marginTop: theme.spacing ( 1 ),
		fontWeight: 300,
		color: theme.colors.white,
		textAlign: 'center'
	},
	white: {
		color: theme.colors.white,
		'&:hover': {
			textDecoration: 'underline'
		}
	},
	marginTop: {
		marginTop: theme.spacing ( 2 )
	},
	marginBottom: {
		marginBottom: theme.spacing ( 2 ),
	},
}) );
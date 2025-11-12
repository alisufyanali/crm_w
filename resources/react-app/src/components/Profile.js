import React, { useEffect, useCallback } from 'react';
import { Grid, Typography, Divider, FormControl, FormLabel, FormGroup, FormControlLabel, Tooltip, IconButton } from '@mui/material';
import HelpIcon from '@mui/icons-material/Help';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Formik, Form, Field } from 'formik';
import { FormikTextField, FormikKeyboardDatePicker, FormikRadioGroup, FormikCheckbox, Waiter, ColorButton, Avatar, PhoneNumber } from 'components';
import makeStyles from '@mui/styles/makeStyles';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import { useRequest, useModal, useFormOptions  } from 'hooks';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import actions from 'actions';
import clsx from 'clsx';
import { parseISO, format } from 'date-fns';

const inputProps = { type: 'text', variant: 'outlined', size: 'small' },
	GridFormikTextField = ({ xs, sm, md, lg, ...rest }) => (
		<Grid item {...{ xs, sm, md, lg }}>
			<FormikTextField { ...inputProps } { ...rest } />
		</Grid>
	),
	KeyboardButtonProps = { 'aria-label': 'change birthday' },
	userFields = [
		'firstname',
		'lastname',
		'birthday',
		'phone',
		'whatsapp',
		'address',
		'city',
		'state',
		'zipcode',
		'country',
		'products',
		'currency',
		'leverage',
		'type',
		'referral',
		'end',
		'status'
	],
	getUserValues = values => userFields.reduce (
		( res, field ) => res[ field ] ? res : ({ ...res, [ field ]: '' }),
		values || {}
	),
	defaultUser = getUserValues ({ products: [], waiter: true }),
	requiredProps = {
		required: true,
		validate: value => value ? undefined : 'Required'
	},
	initialPassword = { current_password: '', password: '' },
	validatePassword = ({ current_password, password }) => {
		const errors = {};

		if ( !current_password ) errors.current_password = 'Required';
		if ( !password ) errors.password = 'Required';

		return errors;
	};


export default function Profile ( { handleChange } )
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		radioOptions = [
			{ value: '1', label: t( 'common.yes' ) },
			{ value: '0', label: t( 'common.no' ) }
		],
		dispatch = useDispatch(),
		profile = useSelector ( st => getUserValues ( prepareUser ( st.user ) || defaultUser ), shallowEqual ),
		{ settings } = useSelector ( st => st.settings ),
		[ userWaiter, userRequest ] = useRequest ( 'getUser' ),
		[ editUserWaiter, editUser ] = useRequest ( 'editUser', false, false, true ),
		[ verifyEmailWaiter, verifyEmail ] = useRequest ( 'verifyEmail', false, false, true ),
		[ passwordWaiter, changePassword ] = useRequest ( 'changePassword', false, false, true ),
		location = useLocation(),
		params = new URLSearchParams(location.search),
		verify = params.get('verify') === 'resend',
		onUpload = useCallback (
			( url ) => dispatch (
				actions.mergeUser ({ avatar: url })
			),
			[ dispatch ]
		),
		onSubmitPassword = useCallback (
			( values, { setErrors, resetForm } ) => {
				changePassword ( values )
					.then ( ({ error, response: { result: { message } = {} } = {} }) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else
						{
							resetForm();

							dispatch (
								actions.notistack (
									message,
									{ variant: 'success' }
								)
							);
						}
					} );
			},
			[ changePassword, dispatch ]
		),
		onSubmitProfile = useCallback (
			( values, { setErrors } ) => {
				editUser ( values )
					.then ( ({ error, response }) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else {
							var message = response.result.message ?? '';
							dispatch ( actions.setUser ( response.result.item ) );
							dispatch (
								actions.openModal (
									'alert',
									{
										icon: 'trophy',
										message,
										button: true,
										buttonText: t('profile.uploadDocs'),
										onClose: () => handleChange( '', 1 )
									}
								)
							);
						}
					} );
			},
			[ editUser, t, dispatch, handleChange ]
		),
		onEmailVerify = useCallback (
			( email ) => {
				verifyEmail ( email )
					.then ( ({ error, response }) => {
						if( !error ) {
							var message = response.result?.message ?? '';
							dispatch ( actions.setUser ( response.result.item ) );
							dispatch (
								actions.openModal (
									'alert',
									{
										icon: 'mail',
										message,
									}
								)
							);
						}
					} );
			},
			[ verifyEmail, dispatch ]
		),
		[ openAvatarUploadModal ] = useModal ( 'upload', { type: 'avatar', message: 'Upload your avatar.', crop: true, onUpload } ),
		[ formOptions,, formOptionsWaiter ] = useFormOptions();

	useEffect (
		() => {
			userRequest()
				.then ( ( { response: { result } = {} } = {} ) => {
					if ( !result || typeof result !== 'object' ) return;

					dispatch ( actions.setUser ( result ) );
				} );
		},
		[ userRequest, dispatch ]
	);

	return (
		<React.Fragment>
			<Grid container spacing={ 3 }>
				<Grid item sm={ 12 } md={ 5 }>
					<Typography className={ classes.setting } variant="h6" color="primary">{ t('profile.header') }</Typography>
					<div className={ classes.profile }>
						<div className={ classes.profile }>
							<Avatar size={ 128 } />
							<div className={ classes.marginLeft }>
								<Typography>{ t('profile.changePicture') }</Typography>
								<Typography className={ classes.title } variant="body2">{ t('profile.maxSize') }</Typography>
							</div>
						</div>
						<div className={ classes.end }>
							<ColorButton color="secondary" variant="contained" onClick={ openAvatarUploadModal }>{ t('profile.action') }</ColorButton>
						</div>
					</div>
				</Grid>
				<Grid item sm={ 12 } md={ 1 } className={ classes.divider }>
					<Divider orientation="vertical" />
				</Grid>
				<Grid item sm={ 12 } md={ 4 }>
					<Formik
						initialValues={ initialPassword }
						validate={ validatePassword }
						onSubmit={ onSubmitPassword }
					>
						{ () =>
							<Form className={ classes.form }>
								<Typography className={ classes.setting } variant="h6" color="primary">{ t('profile.changePortalPassword') }</Typography>
								<Grid container className={ classes.height } alignItems="flex-end">
									<Grid item xs={ 12 } alignSelf="flex-start">
										<Grid container spacing={ 3 }>
											<Grid item sm={ 12 } lg={ 6 }>
												<Field
													component={ FormikTextField }
													type="password"
													name="current_password"
													label={ t('profile.currentPassword') }
													fullWidth
													{ ...inputProps }
												/>
											</Grid>
											<Grid item sm={ 12 } lg={ 6 }>
												<Field
													component={ FormikTextField }
													type="password"
													name="password"
													label={ t('profile.newPassword') }
													fullWidth
													{ ...inputProps }
												/>
											</Grid>
										</Grid>
									</Grid>
									<Grid item xs={ 12 }>
										<div className={ classes.end }>
											<ColorButton type="submit" color="secondary" variant="contained">{ t('common.save') }</ColorButton>
										</div>
									</Grid>
								</Grid>
							</Form>
						}
					</Formik>
				</Grid>
			</Grid>
			<Divider className={ classes.margin } />
			{ !formOptionsWaiter &&
				<Formik
					enableReinitialize
					initialValues={ profile }
					onSubmit={ onSubmitProfile }
				>
					{ ({ values }) => (
						<Form>
							<Grid container spacing={ 2 }>
								<Grid item xs={ 12 }>
									<Typography className={ clsx ( classes.title, classes.titleBottom ) } variant="body2">
										{ t( 'profile.disclaimer' ) }
									</Typography>
								</Grid>
								<Grid item xs={ 12 } md={ 4 }>
									<Grid container spacing={ 2 }>
										<Field
											fullWidth
											name="firstname"
											label={ t( 'profile.firstname' ) }
											component={ GridFormikTextField }
											xs={ 12 }
											md={ 6 }
											disabled={ profile?.firstname ? true : false }
											{ ...requiredProps }
										/>
										<Field
											fullWidth
											name="lastname"
											label={ t( 'profile.lastname' ) }
											component={ GridFormikTextField }
											xs={ 12 }
											md={ 6 }
											disabled={ profile?.lastname ? true : false }
											{ ...requiredProps }
										/>
										<Grid item container xs={ 12 }>
											<Field
												fullWidth
												name="email"
												label={ t( 'common.email' ) }
												component={ GridFormikTextField }
												xs={ 8 }
												disabled={ profile?.verified_at ? true : false }
												{ ...requiredProps }
											/>
											<Grid item container alignItems='center' justifyContent={ profile?.email_verified_at ? 'start' : 'end' } xs={ 4 }>
											{ profile?.email_verified_at ?
												<VerifiedIcon className={ classes.marginIconLeft } color="secondary" />
												:
												<ColorButton onClick={ () => onEmailVerify( values.email ) } color="primary" variant="contained">
													{ t( 'common.verify' ) }
												</ColorButton>
											}
											</Grid>
										</Grid>
										{ profile?.email_verified_at === null && verify &&
											<Grid item xs={ 12 } container justifyContent="center">
												<Typography variant="body2" color="error">
													{ t( 'profile.verificationExpired' ) }
												</Typography>
											</Grid>
										}
										<Grid item xs={ 8 }>
											<Field
												component={ FormikKeyboardDatePicker }
												name="birthday"
												label={ t( 'profile.dateOfBirth' ) }
												inputVariant="outlined"
												disabled={ profile?.birthday ? true : false }
												{...{ KeyboardButtonProps }}
											/>
											<Field
												className={ classes.marginTop }
												name="phone"
												label={ t( 'profile.mobile' ) }
												component={ PhoneNumber }
												{ ...inputProps }
											/>
										</Grid>
										<Grid item container xs={ 4 } alignItems="flex-end">
											<FormControl className={ classes.paddingLeft } component="fieldset">
												<FormLabel
													component="legend"
													classes={{
														root: classes.label
													}}
												>
													{ t( 'profile.whatsapp' ) }
												</FormLabel>
												<Field
													row
													aria-label="position"
													color="primary"
													name="whatsapp"
													options={ radioOptions }
													component={ FormikRadioGroup }
												/>
											</FormControl>
										</Grid>
										<Field
											fullWidth
											name="address"
											label={ t( 'profile.address' ) }
											component={ GridFormikTextField }
											xs={ 12 }
											disabled={ profile?.address ? true : false }
										/>
										<Field
											fullWidth
											name="city"
											label={ t( 'profile.city' ) }
											component={ GridFormikTextField }
											xs={ 12 }
											md={ 6 }
											disabled={ profile?.city ? true : false }
										/>
										<Field
											fullWidth
											name="state"
											label={ t( 'profile.state' ) }
											component={ GridFormikTextField }
											xs={ 12 }
											md={ 6 }
											disabled={ profile?.state ? true : false }
										/>
										<Field
											fullWidth
											name="zipcode"
											label={ t( 'profile.postalCode' ) }
											component={ GridFormikTextField }
											xs={ 12 }
											md={ 6 }
											disabled={ profile?.zipcode ? true : false }
										/>
										{ formOptions.country?.length > 0 &&
											<Field
												select
												fullWidth
												name="country.id"
												label={ t( 'profile.country' ) }
												component={ GridFormikTextField }
												xs={ 12 }
												md={ 6 }
												disabled={ profile?.country ? true : false }
											>
												{ formOptions.country }
											</Field>
										}
									</Grid>
								</Grid>
								<Grid item className={ classes.flexTop } xs={ false } md={ 2 }>
									<Tooltip placement="right" disableFocusListener title={ t( 'profile.showOnID' ) }>
										<IconButton className={ classes.marginQuestion } size="small" aria-label="Help">
											<HelpIcon color="primary"/>
										</IconButton>
									</Tooltip>
								</Grid>
								<Grid item xs={ 12 } md={ 4 }>
									<Grid container spacing={ 2 }>
										{ formOptions?.products.length > 0 &&
											<Field
												select
												fullWidth
												name="products"
												label={ t( 'profile.products' ) }
												component={ GridFormikTextField }
												xs={ 12 }
												SelectProps={{ multiple: true }}
											>
												{ formOptions.products }
											</Field>
										}
										{ formOptions?.currency.length > 0 &&
											<Field
												select
												fullWidth
												name="currency"
												label={ t( 'profile.currency' ) }
												component={ GridFormikTextField }
												xs={ 12 }
											>
												{ formOptions.currency }
											</Field>
										}
										<Field
											select
											fullWidth
											name="leverage"
											label={ t( 'profile.leverage' ) }
											component={ GridFormikTextField }
											xs={ 12 }
										>
											{ formOptions.leverage }
										</Field>
										<Field
											select
											fullWidth
											name="type"
											label={ t( 'profile.accountType' ) }
											component={ GridFormikTextField }
											xs={ 12 }
										>
											{ formOptions.accountType }
										</Field>
										<Field
											fullWidth
											name="promocode"
											disabled={ profile?.referred_by ? true : false }
											value={ profile?.refer ? profile?.refer.firstname + ' ' + profile?.refer.lastname : undefined }
											label={ t( 'profile.referred' ) }
											component={ GridFormikTextField }
											xs={ 12 }
										/>
										<Grid item xs={ 12 }>
											<FormControl className={ classes.marginBottom } component="fieldset">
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
																/>
															}
														/>
													}
												</FormGroup>
											</FormControl>
										</Grid>
										<Grid item xs={ 12 } container justifyContent='end' alignSelf='end'>
											<ColorButton type="submit" color="secondary" variant="contained" disabled={ !values.end }>
												{ t( 'common.save' ) }
											</ColorButton>
										</Grid>
									</Grid>
								</Grid>
							</Grid>
						</Form>
					) }
				</Formik>
			}
			{ ( userWaiter || editUserWaiter || formOptionsWaiter || passwordWaiter || verifyEmailWaiter ) &&
				<Waiter />
			}
		</React.Fragment>
	)
}


const useStyles = makeStyles ( theme => ({
	screen: {
		height: 'calc(100vh - 120px)',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center'
	},
	divider: {
		display: 'flex',
		justifyContent: 'center',
		alignContent: 'center'
	},
	margin: {
		marginTop: theme.spacing ( 3 ),
		marginBottom: theme.spacing ( 3 )
	},
	marginTop: {
		marginTop: theme.spacing ( 2 )
	},
	marginBottom: {
		marginBottom: theme.spacing ( 2 ),
	},
	marginLeft: {
		marginLeft: theme.spacing ( 6 ),
		alignSelf: 'center'
	},
	marginIconLeft: {
		marginLeft: theme.spacing ( 2 ),
	},
	marginQuestion: {
		marginTop: theme.spacing ( 0.5 )
	},
	flexTop: {
		display: 'flex',
		alignItems: 'flex-start'
	},
	titleBottom: {
		marginBottom: theme.spacing ( 1 )
	},
	paddingLeft: {
		paddingLeft: theme.spacing ( 2 )
	},
	end: {
		display: 'flex',
		alignSelf: 'flex-end',
		justifyContent: 'flex-end'
	},
	profile: {
		display: 'flex',
		justifyContent: 'space-between',
		alignContent: 'center'
	},
	title: {
		fontWeight: 300
	},
	setting: {
		marginBottom: theme.spacing ( 2 ),
	},
	label: {
		fontSize: '0.75rem',
		marginBottom: '-8px'
	},
	topAlign: {
		alignItems: 'flex-start'
	},
	form: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'stretch',
		justifyContent: 'space-between',
		height: '100%',
	},
	height: {
		height: '100%'
	},
	link: {
		textDecoration: 'none',
	}
}) );

function prepareUser ({ products = [], whatsapp = 0, currency, countries, type, birthday, ...rest })
{
	return {
		...rest,
		products:  products.map ( ({ id }) => id ),
		whatsapp: String ( whatsapp ),
		currency: currency,
		country: countries,
		type: type ? type.id : null,
		birthday: birthday != null ? format( parseISO(birthday), 'dd-MM-yyyy') : null
	};
}

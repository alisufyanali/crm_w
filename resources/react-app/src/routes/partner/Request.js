import React, { useCallback } from 'react';
import { 
	Typography,
	Container,
	FormControl,
	FormGroup,
	FormControlLabel,
	Grid,
	MenuItem,
	Paper
} from '@mui/material';
import { Formik, Form, Field } from 'formik';
import { FormikTextField, FormikRadioGroup, FormikCheckbox, FormikSubmitButton, Waiter } from 'components';
import makeStyles from '@mui/styles/makeStyles';
import { useFormOptions, useRequest } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import actions from 'actions';

const initialValues = {
		work_industry: '',
		average_deposit: '',
		has_office: '',
		other_broker: '',
		clients: '',
		volume: '',
		website: '',
		partner_type: '',
		currency_id: '',
		terms: false
	},
	formControlLabelProps = { labelPlacement: 'end' };


export default function PartnerRequest ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		navigate = useNavigate(),
		radioOptions = [
			{ value: '1', label: t( 'common.yes' ) },
			{ value: '0', label: t( 'common.no' ) }
		],
		[ waiter, request ] = useRequest ( 'joinPartner', false, false, true ),
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( values )
				.then ( ({ error, response: { result: { error: alertError, message } = {} } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						navigate.goBack();

						setTimeout (
							() => dispatch (
								actions.openModal (
									'alert',
									{ icon: alertError ? 'alert' : 'trophy', message }
								)
							)
						);
					}
				} ),
			[ navigate, dispatch, request ]
		),
		[{ currency }] = useFormOptions();

	return (
        <Container className={ classes.container } maxWidth={ false }>
			<Grid container justifyContent="center">
				<Grid item xs={ 12 } sm={ 8 } md={ 6 }>
					<Paper className={ classes.paper }>
						<Formik {...{ initialValues, onSubmit }}>
							<Form>
								<Grid container className={ classes.intro }>
									<Grid container>
										<Typography variant="h6" className={ classes.title }>
											{ t('partner.join.header') } 
										</Typography>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.work') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<Field
												component={ FormikTextField }
												name="work_industry"
												label={ t('partner.join.workLabel') }
												variant="outlined"
												size="small"
												fullWidth
												select
												SelectProps={
													{ autoWidth: true }
												}
											>
												<MenuItem key="financial" value="financial">
													{ t('partner.join.financial') }
												</MenuItem>
												<MenuItem key="internet" value="internet">
													{ t('partner.join.internet') }
												</MenuItem>
												<MenuItem key="services" value="services">
													{ t('partner.join.services') }
												</MenuItem>
											</Field>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.averageDeposit') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<Field
												component={ FormikTextField }
												name="average_deposit"
												label={ t('partner.join.averageDepositLabel') }
												variant="outlined"
												size="small"
												fullWidth
												select
												SelectProps={
													{ autoWidth: true }
												}
											>
												<MenuItem key="50" value="50">
													50 to 300
												</MenuItem>
												<MenuItem key="300" value="300">
													300 to 1000
												</MenuItem>
												<MenuItem key="1000" value="1000">
													1000 to 5000
												</MenuItem>
											</Field>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.office') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<FormControl component="fieldset">
												<Field
													row
													name="has_office"
													component={ FormikRadioGroup }
													options={ radioOptions }
													color="primary"
													{...{ formControlLabelProps }}
												/>
											</FormControl>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.otherBroker') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<FormControl component="fieldset">
												<Field
													row
													name="other_broker"
													component={ FormikRadioGroup }
													options={ radioOptions }
													color="primary"
													{...{ formControlLabelProps }}
												/>
											</FormControl>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.clients') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<Field
												component={ FormikTextField }
												name="clients"
												label={ t('partner.join.clientsLabel') }
												variant="outlined"
												size="small"
												fullWidth
												select
											>
												<MenuItem key="5-to-50" value="5-to-50">
													5 to 50
												</MenuItem>
												<MenuItem key="51-to-100" value="51-to-100">
													51 to 100
												</MenuItem>
												<MenuItem key="101+" value="101+">
													101 and more
												</MenuItem>
											</Field>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.volume') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<Field
												component={ FormikTextField }
												name="volume"
												label={ t('partner.join.volumeLabel') }
												variant="outlined"
												size="small"
												fullWidth
												select
											>
												<MenuItem key="5-to-20" value="5-to-20">
													5 to 20 lots
												</MenuItem>
												<MenuItem key="20-to-50" value="20-to-50">
													20 to 50 lots
												</MenuItem>
												<MenuItem key="50-to-100" value="50-to-100">
													50 to 100 lots
												</MenuItem>
												<MenuItem key="100+" value="20-to-50">
													Over 100 lots
												</MenuItem>
											</Field>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t('partner.join.website') }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<FormControl component="fieldset">
												<Field
													row
													name="website"
													component={ FormikRadioGroup }
													options={ radioOptions }
													color="primary"
													{...{ formControlLabelProps }}
												/>
											</FormControl>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t( 'partner.join.partnerSelect' ) }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<FormControl component="fieldset">
												<Field
													row
													name="partner_type"
													component={ FormikRadioGroup }
													options={[
														{ value: 'partner', label: t( 'partner.ib' ) },
														{ value: 'affiliate', label: t( 'partner.affiliate' ) }
													]}
													color="primary"
													{...{ formControlLabelProps }}
												/>
											</FormControl>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<Grid container xs={ 12 } sm={ 6 } md={ 8 }>
											<Typography variant="subtitle1">
												{ t( 'partner.join.baseCurrency' ) }
											</Typography>
										</Grid>
										<Grid item xs={ 12 } sm={ 6 } md={ 4 }>
											<Field
												component={ FormikTextField }
												name="currency_id"
												label={ t( 'common.currency' ) }
												variant="outlined"
												size="small"
												fullWidth
												select
											>
												{ currency }
											</Field>
										</Grid>
									</Grid>
									<Grid container className={ classes.marginBottom }>
										<FormGroup>
											<FormControlLabel
												control={ <Field component={ FormikCheckbox } name="terms" /> }
												label={ t( 'partner.join.terms' ) }
											/>
										</FormGroup>
									</Grid>
									<Grid container justifyContent="flex-end">
										<FormikSubmitButton color="secondary" target="terms">{ t( 'partner.join.action' ) }</FormikSubmitButton>
									</Grid>
								</Grid>
							</Form>
						</Formik>
						{ waiter &&
							<Waiter />
						}
					</Paper>
				</Grid>
			</Grid>
		</Container>
    );
}

const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0
	},
	intro: {
		padding: theme.spacing ( 2 )
	},
	paper: {
		position: 'relative',
		minHeight: 'calc(100vh - 330px)'
	},
	card: {
		padding: 30,
		textAlign: 'center'
	},
	partner: {
		marginTop: theme.spacing ( 3 ),
		marginBottom: theme.spacing ( 3 ),
		fontWeight: 300,
		textTransform: 'none'
	},
	empty: {
		marginTop: 20,
		marginBottom: 20,
		fontWeight: 300,
		textAlign: 'center'
	},
	center: {
		textAlign: 'center'
	},
	margin: {
		margin: 25
	},
	marginBottom: {
		marginBottom: theme.spacing( 2 )
	},
	marginTop: {
		marginTop: 10
	},
	news: {
		height: 315
	},
	title: {
		fontWeight: 300,
		marginBottom: theme.spacing(2)
	},
	calendar: {
		padding: 10,
		minHeight: 315
	},
	icon: {
		fontSize: 120
	},
}) );

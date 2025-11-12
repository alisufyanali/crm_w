import React, { useCallback } from 'react';
import { Typography, Grid, Paper, Link as LinkButton } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Link } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import { FormikTextField, ColorButton, Waiter } from 'components';
import { useDispatch } from 'react-redux';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import actions from 'actions';

const initialValues = { email: '' };


export default function ForgotPassword ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		[ waiter, emailPassword ] = useRequest ( 'emailPassword', false, false, true ),
		onSubmit = useCallback (
			( { email }, { setErrors } ) => {
				emailPassword ( email )
					.then ( ({ error, response: { result: { message } = {} } = {} }) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else
						{
							dispatch (
								actions.notistack (
									message,
									{ variant: 'success' }
								)
							);
						}
					} );
			},
			[ emailPassword, dispatch ]
		);

	return (
        <Grid container className={ classes.container }>
			<Grid item md={ 3 } sm={ 8 } xs={ 10 } spacing={ 8 }>
				<Typography className={ classes.header } variant="h5" component="h5">
					{ t( 'forgotPassword.header' ) }
				</Typography>
				<Paper className={ classes.padding }>
					<Formik {...{ initialValues, onSubmit }}>
						<Form>
							<div className={ classes.form }>
								<Field
									component={ FormikTextField }
									name="email"
									label={ t( 'forgotPassword.registeredEmail' ) }
									variant="outlined"
									fullWidth
									required
								/>
								<Grid container className={ classes.buttonContainer } justifyContent="flex-end">
									<ColorButton
										type="submit"
										variant="contained"
										color="secondary"
										size="large"
									>
										{ t( 'forgotPassword.action' ) }
									</ColorButton>
								</Grid>
							</div>
						</Form>
					</Formik>
					{ waiter &&
						<Waiter />
					}
				</Paper>
				<Typography className={ classes.white }>
					{ t( 'forgotPassword.changeYourMind' ) }
					<Link to="/login" className={ classes.link }>
						<LinkButton color="inherit" underline="hover">
							{ t( 'common.signIn' ) }
						</LinkButton>
					</Link>
					<Link className={ classes.link } to="/register">
						<LinkButton color="inherit" underline="hover">
							{ t( 'common.createAccount' ) }
						</LinkButton>
					</Link>
				</Typography>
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
	form: {
		padding: theme.spacing ( 2 )
	},
	padding: {
		padding: theme.spacing ( 1 )
	},
	link: {
		textDecoration: 'none',
		color: theme.colors.white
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
	white: {
		display: 'flex',
		justifyContent: 'space-around',
		marginTop: theme.spacing ( 1 ),
		fontWeight: 300,
		color: theme.colors.white,
		textAlign: 'center',
		'@media (max-width: 414px)': {
			flexDirection: 'column'
		}
	}
}) );

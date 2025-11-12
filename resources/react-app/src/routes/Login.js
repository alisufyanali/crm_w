import React, { useCallback } from 'react';
import { Paper, Grid, Typography, Container } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { FormikTextField, ColorButton, Waiter } from 'components';
import { Formik, Form, Field } from 'formik';
import { useRequest, useAction } from 'hooks';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const initialValues = { login: '', password: '' }


export default React.memo ( Login );

function Login ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'login', false, false, true ),
		dispatchLogin = useAction ( 'login' ),
		onSubmit = useCallback (
			( { login, password }, { setErrors } ) => {
				request ( login, password )
					.then ( ( { error, response } = {} ) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else dispatchLogin ( response );
					} );
			},
		[ request, dispatchLogin ]
	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container justifyContent="center" alignItems="center" direction="column">
				<Grid item>
					<Typography className={ classes.header } variant="h5" component="h5">
						{ t( 'login.header') }
					</Typography>
				</Grid>
				<Grid container justifyContent="center" spacing={ 2 }>
					<Grid item lg={ 3 } md={ 5 } sm={ 7 } xs={ 12 }>
						<Paper className={ classes.padding }>
							<Formik {...{ initialValues, onSubmit }}>
								{ () =>
									<Form className={ classes.form }>
										<Grid container alignItems="flex-end" spacing={ 2 }>
											<Grid item xs={ 12 }>
												<Field
													component={ FormikTextField }
													name="login"
													label={ t('common.emailOrID') }
													variant="outlined"
													fullWidth
													autoFocus
													required
												/>
											</Grid>
											<Grid item xs={ 12 }>
												<Field
													component={ FormikTextField }
													name="password"
													label={ t('common.password') }
													type="password"
													variant="outlined"
													autoComplete="on"
													fullWidth
													required
												/>
											</Grid>
										</Grid>
										<Grid container className={ classes.buttonContainer } justifyContent="flex-end">
											<ColorButton
												type="submit"
												variant="contained"
												color="secondary"
											>
												{ t( 'common.signIn') }
											</ColorButton>
										</Grid>
									</Form>
								}
							</Formik>
						</Paper>
					</Grid>
				</Grid>
				<Grid item xs={ 12 }>
					<Typography className={ classes.signup } noWrap>
						<Link to="/recover" className={ classes.link }>
							{ t( 'login.forgotPassword') }
						</Link>
						<span className={ classes.middle }>
							{ t( 'login.dontHaveAnAccount') }
						</span>
						<Link to="/register" className={ classes.link }>
							{ t( 'login.signUp') }
						</Link>
					</Typography>
				</Grid>
			</Grid>
				{ waiter &&
					<Waiter />
				}
		</Container>
    );
}


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		minHeight: 'calc(100vh - 264px)'
	},
	form: {
		padding: theme.spacing ( 2 ),
	},
	padding: {
		padding: theme.spacing ( 1 ),
		'@media (max-width: 414px)': {
			padding: 0
		}
	},
	middle: {
		padding: 0,
		marginLeft: theme.spacing ( 1 ),
		marginRight: theme.spacing ( 1 ),
	},
	link: {
		textDecoration: 'none',
		color: theme.colors.white,
		'&:hover': {
			textDecoration: 'underline'
		}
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
		justifyContent: 'space-between',
		marginTop: theme.spacing ( 1 ),
		fontWeight: 300,
		color: theme.colors.white,
		textAlign: 'center',
		'@media (max-width: 414px)': {
			flexDirection: 'column'
		}
	}
}) );

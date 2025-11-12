import React, { useState, useCallback, useEffect } from 'react';
import { Typography, Grid, Paper, Link as LinkButton } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Formik, Form, Field } from 'formik';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FormikTextField, ColorButton, Waiter } from 'components';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useAutoRequest, useRequest } from 'hooks';
import actions from 'actions';
import api from 'api';

const validate = ({ email, password, password_confirmation }) => {
	const errors = {};

	if ( !email ) errors.email = 'Required';
	if ( !password ) errors.password = 'Required';
	if ( password_confirmation !== password ) errors.password_confirmation = 'Passwords must match';
	if ( !password_confirmation ) errors.password_confirmation = 'Required';

	return errors;
};


export default function ResetPassword ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		navigate = useNavigate(),
		[ initialValues, setInitialValues ] = useState ( null ),
		{ token } = useParams(),
		[ response, waiter, error ] = useAutoRequest ( 'passwordToken', [ token ] ),
		[ waiter2, passwordReset ] = useRequest ( 'passwordReset', false, false, true ),
		onSubmit = useCallback (
			( { email, password, password_confirmation }, { setErrors } ) => {
				passwordReset ( email, password, password_confirmation, token )
					.then ( ({ error, response: { result: { message, user } = {} } = {} }) => {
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

							if ( user )
							{
								if ( user.api_token ) api.web.setToken ( user.api_token );

								dispatch ( actions.login ( user ) );

								navigate ( '/' );
							}
						}
					} );
			},
			[ token, navigate, passwordReset, dispatch ]
		);

	useEffect (
		() => {
			if ( !token ) navigate ( '/' );
		},
		[ token, navigate ]
	);

	useEffect (
		() => {
			const { result: { email } = {} } = response || {};

			if ( email )
			{
				setInitialValues ({
					email,
					password: '',
					password_confirmation: ''
				});
			}
		},
		[ response ]
	);

	return (
        <Grid container className={ classes.container }>
            <Grid item md={ 3 } sm={ 8 } xs={ 12 }>
                <Typography className={ classes.header } variant="h5" component="h5">
                    { t( 'resetPassword.header' ) }
                </Typography>
                <Paper className={ classes.padding }>
                    { !error && !!initialValues &&
                        <Formik enableReinitialize {...{ initialValues, validate, onSubmit }}>
                            <Form className={ classes.margin }>
								<Field
									className={ classes.input }
									component={ FormikTextField }
									name="email"
									label={ t( 'common.email' ) }
									variant="outlined"
									fullWidth
									disabled
								/>
								<Field
									className={ classes.input }
									component={ FormikTextField }
									type="password"
									name="password"
									label={ t( 'profile.newPassword' ) }
									variant="outlined"
									fullWidth
								/>
								<Field
									className={ classes.input }
									component={ FormikTextField }
									type="password"
									name="password_confirmation"
									label={ t( 'resetPassword.confirmPassword' ) }
									variant="outlined"
									fullWidth
								/>
								<ColorButton
									type="submit"
									variant="contained"
									color="secondary"
									size="large"
								>
									{ t( 'resetPassword.action' ) }
								</ColorButton>
                            </Form>
                        </Formik>
                    }
                    { error && error.message }
                    { ( waiter || waiter2 ) &&
                        <Waiter />
                    }
                </Paper>
                <Typography className={ classes.white }>
                    Change your mind?
                    <Link to="/login" className={ classes.link }>
                        <LinkButton color="inherit">
                            { t( 'common.signIn' ) }
                        </LinkButton>
                    </Link>
                    <Link to="/register" className={ classes.link }>
                        <LinkButton color="inherit">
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
		minHeight: 'calc(100vh - 64px)'
	},
	margin: {
		margin: theme.spacing ( 2 )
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
		marginTop: theme.spacing ( 2 )
	},
	input: {
		marginBottom: theme.spacing ( 1 )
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

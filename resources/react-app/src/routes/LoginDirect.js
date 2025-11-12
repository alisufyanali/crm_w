import React, { useEffect } from 'react';
import { Paper, Grid, Typography, CircularProgress } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest, useAction } from 'hooks';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate } from 'react-router-dom';

export default React.memo ( LoginDirect );

function LoginDirect ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		{ login } = useParams(),
		navigate = useNavigate(),
		[ , request ] = useRequest ( 'loginDirect', false, false, true ),
		dispatchLogin = useAction ( 'login' );

	useEffect (
			() => {
				
				localStorage.setItem('token', null);

				request ( login )
					.then ( ( { error, response } = {} ) => {
						if ( error )
						{
							if ( error.errors ) console.warn(error.errors);
						}
						else {
							dispatchLogin ( response );
						}
						setTimeout( () => navigate('/accounts'), 3000 );
					} );
			},
		[ login, navigate, request, dispatchLogin ]
	);
	return (
        <Grid container alignItems="flex-start" className={ classes.container }>
			<Grid container justifyContent="center">
				<Grid item lg={ 3 } md={ 5 } sm={ 7 } xs={ 10 }>
					<Paper className={ classes.padding }>
						<Grid className={ classes.loader } container justifyContent="center" alignItems="center">
							<CircularProgress />
						</Grid>
						<Grid className={ classes.loggin } container justifyContent="center" alignItems="center">
							<Typography variant="h5" component="h5">
								{ t('common.directLogin') }
							</Typography>
						</Grid>
					</Paper>
				</Grid>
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
	loader: {
		paddingTop: theme.spacing ( 3 ),
	},
	loggin: {
		paddingTop: theme.spacing ( 3 ),
		paddingBottom: theme.spacing ( 3 ),
	},
	padding: {
		padding: theme.spacing ( 3 ),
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
		textAlign: 'center'
	}
}) );

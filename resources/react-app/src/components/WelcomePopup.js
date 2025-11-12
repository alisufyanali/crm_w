import React, { useState, useCallback } from 'react';
import { Grid, Box, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useNavigate } from "react-router-dom";
import { ColorButton, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { useRequest } from 'hooks';
import theme from 'theme';
import clsx from 'clsx';


export default React.memo ( WelcomePopup );

function WelcomePopup ({ user })
{
	const classes = useStyles(),
		navigate = useNavigate(),
		{ t } = useTranslation(),
		[ first, setFirst ] = useState( !!user.type ? false : true ),
		[ waiter, request ] = useRequest ( 'setType' ),
		{ settings } = useSelector ( st => st.settings );

	const handleLive = useCallback(() => {
		request ( user.id, 'Live' )
			.then ( ( { error } = {} ) => {
				if(!error) {
					setFirst( false );
					navigate('/profile');
				}
			} );
	}, [ user, request, navigate, setFirst ]);

	const handleDemo = useCallback(() => {
		request ( user.id, 'Demo' )
			.then ( ( { response, error } = {} ) => {
				if(!error) {
					setFirst( false );
				}
			} );
	}, [ user, request, setFirst ])

	return (
        <React.Fragment>
		{ first &&
			<div className={ classes.popup }>
				<Grid
					container
					direction="column"
					alignItems="center"
					justifyContent="center"
					style={{ minHeight: '100vh' }}
				>
					<Box
						width="40%"
						bgcolor="white"
					>
						<Box
							p={ 2 }
							bgcolor="primary.main"
						>
							<Typography variant="h6" color="white">
								{ t('welcomePopup.header') }
							</Typography>
						</Box>
						<Box p={ 2 } pb={ 0 }>
							<Grid
								container
								justifyContent="space-between"
								alignContent="center"
							>
								<Grid
									item
									xs={ 6 }
									style={{ display: 'block', borderRight: `1px solid ${theme.colors.text}`}}
								>
									<Box pt={ 2 }>
										<Typography
											align="center"
											variant="subtitle1"
											className={ classes.lineheight }
											color={ theme.colors.text }
										>
											{ t('welcomePopup.left.title1') }
											<br />
											{ t('welcomePopup.left.title2') }
										</Typography>
									</Box>
									<Box p={ 3 } pt={ 1 }>
										<Typography
											align="center"
											variant="h4"
											style={{ color: theme.palette.primary.main, fontWeight: 'bold' }}
										>
											$10,000
										</Typography>
										<Typography
											align="center"
											variant="subtitle1"
											color={ theme.colors.text }
										>
											{ t( 'welcomePopup.left.subTitle' ) }
										</Typography>
									</Box>
									<Typography
										align="center"
										variant="body2"
										color={ theme.colors.text }
									>
										• { t( 'welcomePopup.left.option1' ) }
									</Typography>
									<Typography
										align="center"
										variant="body2"
										color={ theme.colors.text }
									>
										• { t( 'welcomePopup.left.option2' ) }
									</Typography>
									<Box p={ 2 }>
										<ColorButton
											fullWidth
											variant="contained"
											style={{ background: theme.colors.gradient }}
											onClick={ handleDemo }
										>
											<Typography
												variant="subtitle1"
												className={ clsx( classes.lineheight, classes.button ) }
											>{ t( 'welcomePopup.left.action' ) }<br />
												<Typography
													variant="body2"
												>
													{ t( 'welcomePopup.left.subAction' ) }
												</Typography>
											</Typography>
										</ColorButton>
									</Box>
								</Grid>
								<Grid item xs={ 6 }>
									<Box pt={ 2 }>
										<Typography
											align="center"
											variant="subtitle1"
											className={ classes.lineheight }
										>
											{ t( 'welcomePopup.right.title1' ) }
											<br />
											{ t('welcomePopup.right.title2') }
										</Typography>
									</Box>
									<Box p={ 3 } pt={ 1 }>
										<Typography
											align="center"
											variant="h4"
											style={{ color: theme.palette.primary.main, fontWeight: 'bold' }}
										>
											$0,00
										</Typography>
										<Typography
											align="center"
											variant="subtitle1"
											color={ theme.colors.text }
										>
											{ t( 'welcomePopup.right.subTitle' ) } { settings.minDeposit.value ?? 0 }$
										</Typography>
									</Box>
									<Typography
										align="center"
										variant="body2"
										color={ theme.colors.text }
									>
										• { t( 'welcomePopup.right.option1' ) }
									</Typography>
									<Typography
										align="center"
										variant="body2"
										color={ theme.colors.text }
									>
										• { t( 'welcomePopup.right.option2' ) }
									</Typography>
									<Box p={ 2 } pb={ 0 }>
										<ColorButton
											variant="contained"
											style={{ background: theme.colors.green }}
											fullWidth
											onClick={ handleLive }
										>
											<Typography
												variant="subtitle1"
												className={ clsx( classes.lineheight, classes.button ) }
												style={{ color: theme.colors.white }}
											>{ t( 'welcomePopup.right.action' ) }<br />
												<Typography
													variant="body2"
													style={{ color: theme.colors.white }}
												>{ t( 'welcomePopup.right.subAction' ) }</Typography>
											</Typography>
										</ColorButton>
									</Box>
								</Grid>
							</Grid>
						</Box>
						<Box pt={ 2 } pb={ 3 }>
							<Typography
								align="center"
								variant="body2"
								color={ theme.colors.text }
							>
								{ t( 'welcomePopup.footer' ) }
							</Typography>
						</Box>
					</Box>
				</Grid>
			</div>
		}
		{ waiter &&
			<Waiter />
		}
		</React.Fragment>
    );
}


const useStyles = makeStyles ( theme => ({
	popup: {
		position: 'fixed',
		top: 0,
		left: 0,
		width: '100%',
		height: '100%',
		background: 'rgba(0,0,0,0.6)',
		backdropFilter: 'blur(5px)',
		zIndex: 2
	},
	lineheight: {
		lineHeight: 1
	},
	button: {
		paddingTop: theme.spacing(1),
		paddingBottom: theme.spacing(1),
		fontWeight: 'bold',
	},
	link: {
		textDecoration: 'none'
	}
}) );

import React, { useState, useCallback } from 'react';
import { Typography, TextField, Container,  Grid, Box, Divider, /* Button, List, ListItemButton, ListItemText */ } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Icon, ColorButton, Waiter } from 'components';
import { useField, useRequest } from 'hooks';
import { CopyToClipboard } from 'react-copy-to-clipboard';
// import { Link } from 'react-router-dom';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import { useTranslation } from 'react-i18next';
import actions from 'actions';
import theme from 'theme';
import clsx from 'clsx';


export default function Partner ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		clearError = useCallback ( () => setError ( false ), [] ),
		[ emails, setEmails ] = useField ( '', clearError ),
		[ error, setError ] = useState ( false ),
		[ waiter, request ] = useRequest ( 'sendInvites', false, false, true ),
		onCopy = useCallback (
			() => dispatch ( actions.notistack ( 'Copied', { variant: 'success' } ) ),
			[ dispatch ]
		),
		onInvite = useCallback (
			() => { 
				if (emails) {
					request ( emails ).then ( ({ error, response: { result: { error: alertError, message } = {} } = {} }) => {
						if ( error ) {
							if ( error.errors ) setError ( error.errors );
						} else {
							dispatch ( actions.notistack ( message, { variant: 'success' } ) );
						}
					});
				} else {
					dispatch ( actions.notistack ( t('partner.emailEmpty'), { variant: 'error' } ) );
				}
			},
			[ dispatch, emails, request, t ]
		),
		profile = useSelector ( st =>  st.user, shallowEqual ),
		referral = ( profile && profile.promos && window.location.origin + '/ref?code=' + profile.promos[ 0 ].code ) || '';

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 0 } className={ classes.introBox }>
				{ waiter &&
					<Waiter />
				}
				<Grid mt={ 3 } item xs={ 10 } md={ 6 } className={ clsx ( classes.referral, classes.intro ) }>
					<Icon className={ classes.margin } icon="referral" size={ 128 } color={ theme.colors.white } />
					<Typography className={ clsx ( classes.title, classes.marginBottom ) } variant="h4">
						{ t('partner.header') }
					</Typography>
					<Typography variant="h6" className={ classes.title }>
						{ t('partner.message') }
					</Typography>
					<Typography className={ clsx ( classes.title, classes.marginBottom ) } variant="h6">
						{ t('partner.message2') }
					</Typography>
					<Box className={ classes.box }>
							<Typography className={ classes.marginBottom }>
								{ t('partner.inviteHeader') }
							</Typography>
							<Grid container spacing={ 3 }>
								<Grid item xs={ 10 } md={ 9 }>
									<TextField
										id="emails"
										label={ t('partner.email') }
										type="text"
										variant="outlined"
										onInput={ setEmails }
										value={ emails }
										error={ !!error }
										helperText={ error ? t( 'partner.emailError' ) : '' }
										size="small"
										fullWidth
									/>
								</Grid>
								<Grid item xs={ 2 } md={ 3 }>
									<div>
										<ColorButton
											fullWidth
											color="secondary"
											variant="contained"
											onClick={ onInvite }
										>
											{ t( 'partner.sendInvites' ) }
										</ColorButton>
									</div>
								</Grid>
							</Grid>
							<div className={ classes.divider }>
								<div className={ classes.dividerLine }>
									<Divider />
								</div>
								<div>or</div>
								<div className={ classes.dividerLine }>
									<Divider />
								</div>
							</div>
							<Grid container spacing={ 3 }>
								<Grid item xs={ 10 } md={ 9 }>
									<TextField
										id="referral"
										label={ t( 'partner.share' ) }
										type="text"
										variant="outlined"
										value={ referral }
										readOnly
										size="small"
										fullWidth
										disabled
									/>
								</Grid>
								<Grid item xs={ 2 } md={ 3 }>
									<CopyToClipboard
										text={ referral }
										{...{ onCopy }}
									>
										<ColorButton
											color="secondary"
											variant="contained"
											fullWidth
											disabled={ !referral }
										>
											{ t('partner.copy') }
										</ColorButton>
									</CopyToClipboard>
								</Grid>
							</Grid>
					</Box>
				</Grid>
				{/*
				<Divider flexItem orientation="vertical" />
				<Grid item className={ clsx ( classes.ib, classes.intro ) } xs={ 6 } md={ 4 }>
					<Icon className={ classes.margin } icon="profile" size={ 128 } />
					<Typography className={ clsx ( classes.title, classes.marginBottom ) } variant="h4">
						{ t('partner.ib') } / { t('partner.affiliate') }
					</Typography>
					<List className={ classes.list } component="nav">
						<ListItemButton divider key={ t( 'partner.summary' ) }>
							<ListItemText
								disableTypography
								className={ classes.marginTop }
								primary={
									<div className={ classes.flex }>
										<Typography className={ clsx ( classes.title, classes.center ) } variant="h6">{ t( 'partner.summary' ) }</Typography>
									</div>
								}
							/>
						</ListItemButton>
						<ListItemButton divider key={ t( 'partner.marketing' ) }>
							<ListItemText
								disableTypography
								className={ classes.marginTop }
								primary={
									<div className={ classes.flex }>
										<Typography className={ clsx ( classes.title, classes.center ) } variant="h6">{ t( 'partner.marketing' ) }</Typography>
									</div>
								}
							/>
						</ListItemButton>
						<ListItemButton divider key={ t( 'partner.analytics' ) }>
							<ListItemText
								disableTypography
								className={ classes.marginTop }
								primary={
									<div className={ classes.flex }>
										<Typography className={ clsx ( classes.title, classes.center ) } variant="h6">{ t( 'partner.analytics' ) }</Typography>
									</div>
								}
							/>
						</ListItemButton>
					</List>
					<Link to="/partner/join" className={ classes.link }>
						<Button className={ classes.partner } variant="outlined" color="inherit">{ t( 'partner.action' ) }</Button>
					</Link>
				</Grid>
				*/}
			</Grid>
		</Container>
	)
}


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0
	},
	introBox: {
		justifyContent: 'space-around',
		paddingBottom: theme.spacing ( 3 )
	},
	paper: {
		borderColor: '#DDDDDD'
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
	link: {
		textDecoration: 'none',
		color: 'inherit'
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
	referral: {
		color: theme.colors.white,
		background: theme.palette.primary.main,
		textAlign: 'center'
	},
	ib: {
		color: theme.colors.white,
		background: 'linear-gradient(2deg,' + theme.palette.secondary.main + ' 0%,' + theme.palette.secondary.main + ' 80%, transparent 80.1%)',
		textAlign: 'center'
	},
	referralBox: {
		paddingBottom: 100
	},
	ibBox: {
		marginTop: 20,
		color: theme.colors.white,
		background: theme.palette.primary.main
	},
	promo: {
		color: theme.colors.white,
		fontWeight: 300,
		marginLeft: 15
	},
	promoBox: {
		marginTop: 20,
		padding: 15,
		color: theme.colors.white,
		background: theme.palette.primary.main
	},
	margin: {
		margin: 25
	},
	marginBottom: {
		marginBottom: 10
	},
	marginTop: {
		marginTop: 10
	},
	news: {
		height: 315
	},
	window: {
		paddingTop: 10,
		paddingLeft: 20,
		paddingRight: 20,
		minHeight: 315
	},
	windowHeader: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center'
	},
	windowInside: {
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		flexDirection: 'column',
		padding: 20
	},
	title: {
		fontWeight: 300
	},
	calendar: {
		padding: 10,
		minHeight: 315
	},
	icon: {
		fontSize: 120
	},
	divider: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		textAlign: 'center',
		marginTop: 15,
		marginBottom: 15
	},
	dividerLine: {
		width: 'calc(100% / 2 - 20px)'
	},
	box: {
		color: theme.palette.primary.main,
		background: theme.colors.white,
		marginTop: 15,
		padding: 30,
		fontWeight: 300,
		borderWidth: 1,
		borderStyle: 'solid',
		borderColor: '#ededed',
		textAlign: 'left'
	}
}) );

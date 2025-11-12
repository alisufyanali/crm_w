import React, { useState, useCallback, useEffect } from 'react';
import {
    Box,
    Button,
    Divider,
    Container,
    Grid,
    Paper,
    Typography,
    Chip,
    List,
    ListItemButton,
    ListItemText,
    ListItemIcon,
    ListItemSecondaryAction,
    MenuItem,
} from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { ArrowDownward, Refresh, TrendingUp } from '@mui/icons-material';
import { Account, DotsMenu, Icon, Waiter, Deposit } from 'components';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import { formatDistanceToNowStrict, addDays, parseISO, isPast } from 'date-fns';
import actions from 'actions';
import clsx from 'clsx';


export default React.memo ( Accounts );

/* const getLiveAccounts = values => values.filter (
	( res ) => res.IsDemo ? false : true,
	values || {}
); */


function Accounts ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		{ list, waiter } = useSelector ( st => st.accounts, shallowEqual ),
		[ account, setAccount ] = useState ( list[ 0 ] ),
		liveAccounts = list.filter ( ({ group, Id }) => group.type === 'live' ? true : false ),
		[ wallets, setWallets ] = useState([]),
		[ , walletsRequest ] = useRequest ( 'getWallets' ),
		{ settings } = useSelector ( st => st.settings ),
		refreshAccounts = useCallback (
			() => dispatch (
				actions.accountsRequest()
			),
			[ dispatch ]
		),
		refreshWallets = useCallback (
			() => {
				walletsRequest().then( ( { response: { result } } ) => setWallets(result) );
			},
			[ walletsRequest ]
		),
		thisAccount = useCallback (
			acc => setAccount ( acc ),
			[]
		),
		[ refillWaiter, refillRequest ] = useRequest ( 'refillDemoAccount', false, false, true ),
		onClickRefill = useCallback (
			id => refillRequest ( id )
				.then ( ({ response: { result: { message } = {} } = {} }) => {
					if ( message )
					{
						dispatch (
							actions.openModal (
								'alert',
								{ icon: 'trophy', message }
							)
						);
					}
				} ),
			[ refillRequest, dispatch ]
		),
		[ , webtraderRequest ] = useRequest ( 'getWebtrader', false, false, true ),
		goWebtrader = useCallback (
			( id ) => {
				webtraderRequest( id ).then( ({ response: { result } = {} }) => {
					if ( result )
					{
						var form = document.createElement("form");
						form.setAttribute( 'method', "post" );
						form.setAttribute( 'target', "_blank");
						form.setAttribute( 'action', result.url );
						var login = document.createElement("input");
						login.setAttribute('type',"text");
						login.setAttribute('name', "username");
						login.setAttribute('value', id);

						var password = document.createElement("input");
						password.setAttribute('type',"password");
						password.setAttribute('name',"password");
						password.setAttribute('value', result.password );

						form.appendChild(login);
						form.appendChild(password);

						document.body.appendChild(form);

						form.submit();

						form.parentNode.removeChild(form);
					}
				});
			}, [ webtraderRequest ]); /*refillRequest ( id )
				.then ( ({ response: { result: { message } = {} } = {} }) => {
					if ( message )
					{
						dispatch (
							actions.openModal (
								'alert',
								{ icon: 'trophy', message }
							)
						);
					}
				} ),
			[ refillRequest, dispatch ]
		);
		/*[ resetPasswordWaiter, resetPasswordRequest ] = useRequest ( 'resetAccountPassword', false, false, true ),
		onClickResetPassword = useCallback (
			id => resetPasswordRequest ( id )
				.then ( ({ response: { result: { message } = {} } = {} }) => {
					if ( message )
					{
						dispatch (
							actions.openModal (
								'alert',
								{ icon: 'trophy', message }
							)
						);
					}
				} ),
				[ resetPasswordRequest, dispatch ]
		);*/

	useEffect (
		() => {
			refreshAccounts();
			refreshWallets();
		},
		[ refreshAccounts, refreshWallets ]
	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 2 }>
				<Grid item xs={ 12 }>
					<Paper className={ classes.paper }>
						<Typography className={ clsx ( classes.title, classes.padding ) } variant="h6" color="primary">
							{ t( 'accounts.header' ) }
						</Typography>
						<Divider />
						<Grid container className={ classes.accountContainer }>
							<Grid item xs={ 12 } md={ 3 } className={ classes.accountList }>
								<List component="nav" className={ classes.list }>
									{ list.sort ( ( a, b ) => + a.IsDemo - b.IsDemo ).map ( acc => {
										var left = addDays( parseISO( acc.RegistrationTime ), 30);
										var disabled = isPast (left);

										return (
											<AccountItem
												key={ acc.Id }
												divider
												onClick={ () => thisAccount ( acc ) }
												selected={ acc.Id === account?.Id ? true : false }
												disabled={ disabled }
											>
												<ListItemIcon>
													<Icon icon="profileCircle" color="primary" size={ 40 } />
												</ListItemIcon>
												<ListItemText
													className={ classes.marginTop }
													disableTypography
													primary={
														<div className={ classes.windowHeader }>
															<div className={ classes.flex }>
																<Typography variant="subtitle2" noWrap>{ acc.Id + ' (' + acc.Currency + ')' }</Typography>
																<Typography variant="body2" className={ classes.red }>{ ( acc.IsDemo && !disabled ) && '(' + formatDistanceToNowStrict(  left ) + ' left)' }</Typography>
															</div>
															<Chip label={ acc.IsDemo ? disabled ? t( 'common.disabled' ) :  t( 'common.demo' ) :  t( 'common.live' ) } className={ classes.chip } variant="outlined" />
														</div>
													}
													secondary={ <Typography variant="body2">{ acc.Currency.symbol }{ acc.Balance }</Typography> }
												/>
												<ListItemSecondaryAction className={ classes.accountButtons }>
													{ acc.IsDemo ?
														<Box>
															<GreyButton
																size="small"
																variant="outlined"
																endIcon={ <Refresh /> }
																className={ classes.accountButton }
																onClick={ () => onClickRefill ( acc.Id ) }
															>
																{ t( 'accounts.refill' ) }
															</GreyButton>
														</Box>
														:
														<Box>
															<Deposit button={
																<CustomButton
																	variant="contained"
																	color="secondary"
																	size="small"
																	startIcon={ <ArrowDownward size="small" /> }
																>
																	{ t( 'accounts.deposit' ) }
																</CustomButton>
															}
																accountId={ acc.Id }
															/>
														</Box>
													}
													<Box>
														{ acc.webtrader &&
															<GreyButton
																size="small"
																variant="outlined"
																endIcon={ <TrendingUp /> }
																className={ classes.accountButton }
																onClick={ () => goWebtrader ( acc.Id ) }
															>
																{ t( 'accounts.webtrader' ) }
															</GreyButton>
														}
													</Box>
													<DotsMenu>
														{ ( !acc.IsDemo && liveAccounts.length > 1 ) &&
															<MenuItem onClick={ () => dispatch ( actions.openModal ( 'transfer', { accountId: acc.Id, accounts: liveAccounts, refreshAccounts } ) ) }>{ t( 'accounts.transferLabel' ) }</MenuItem>
														}
														{/*<MenuItem onClick={ () => onClickResetPassword ( acc.Id ) }>Password reset</MenuItem>*/}
														<MenuItem onClick={ () => dispatch ( actions.openModal ( 'password', { accountId: acc.Id } ) ) }>{ t( 'profile.changePassword' ) }</MenuItem>
														<MenuItem
															onClick={ () => dispatch ( actions.openModal ( 'leverage', { accountId: acc.Id, leverageId: acc.Leverage.id, thisAccount } ) ) }
														>
															{ t( 'profile.changeLeverage' ) }
														</MenuItem>
														{ !acc.IsDemo &&
															<MenuItem
																onClick={ () => dispatch ( actions.openModal ( 'withdrawal', { accountId: acc.Id, accounts: liveAccounts, wallets, refreshAccounts } ) ) }
																disabled={ acc.Balance < settings.minWithdrawal.value }
															>
																{ t( 'accounts.withdrawal' ) }
															</MenuItem>
														}
													</DotsMenu>
												</ListItemSecondaryAction>
											</AccountItem>
											)
										}
									)}
									<ListItemButton divider className={ classes.addGrey } onClick={ () => dispatch ( actions.openModal ( 'accountRequest', { thisAccount } ) ) }>
										<ListItemText primary={ '+ ' + t( 'accounts.action' ) } />
									</ListItemButton>
								</List>
							</Grid>
							<Grid item xs={ 12 } md={ 9 } className={ classes.accountScreen }>
							{ account && 
								<React.Fragment>
									{ account.Balance === 0 ?
										<Box className={ classes.empty }>
											<Icon icon="empty" size={ 150 } />
											<Typography className={ classes.marginVertical }>
												{ t( 'accounts.empty' ) }
											</Typography>
											<Deposit
												button={
													<CustomButton
														variant="contained"
														color="secondary"
														size="large"
													>
														{ t( 'accounts.addFunds' ) }
													</CustomButton>
												}
												accountId={ account.Id }
											/>
										</Box>
										:
										<Account {...{ account } } />
									}
								</React.Fragment>
							}
							</Grid>
						</Grid>
					</Paper>
				</Grid>
				{ ( waiter || refillWaiter /* || resetPasswordWaiter*/ ) &&
					<Waiter />
				}
			</Grid>
		</Container>
	)
}


const useStyles = makeStyles ( theme => ({
		container: {
			display: 'flex',
			flexDirection: 'column',
			paddingLeft: 0,
			paddingRight: 0,
		},
		padding: {
			padding: theme.spacing ( 2 )
		},
		flex: {
			display: 'flex',
		},
		red: {
			marginLeft: theme.spacing ( 1 ),
			color: theme.colors.red,
			fontStyle: 'italic',
			'@media (max-width: 414px)': {
				display: 'none'
			}
		},
		addGrey: {
			width: '100%',
			textAlign: 'center',
			background: theme.colors.addGrey
		},
		marginVertical: {
			marginTop: theme.spacing ( 2 ),
			marginBottom: theme.spacing ( 2 )
		},
		marginTop: {
			marginTop: 0
		},
		paper: {
			minHeight: 'calc(100vh - 330px)'
		},
		chip: {
			alignSelf: 'flex-end',
			textAlign: 'right',
			marginRight: theme.spacing(1),
			fontWeight: 'bold',
			textTransform: 'uppercase',
			color: theme.palette.primary.main,
			border: '1px solid' + theme.palette.primary.main,
			borderRadius: theme.spacing(0.5),
		},
		accountContainer: {
			display: 'flex',
			minHeight: 600,
			'@media (max-width: 414px)': {
				minHeight: 0
			}
		},
		accountList: {
			flex: 1,
		//	minWidth: 375,
			borderRight: '1px solid #CCC',
			'@media (max-width: 414px)': {
				minWidth: '100%'
			}
		},
		accountScreen: {
			flex: 4,
		},
		accountButton: {
			marginRight: theme.spacing ( 1 ),
		},
		accountButtons: {
			right: 'inherit',
			width: 'calc(100% - ' + theme.spacing ( 4 ) + ')',
			display: 'flex',
			alignItems: 'center',
			justifyContent: 'space-between',
			left: theme.spacing ( 2 ),
			marginTop: theme.spacing ( 3 )
		},
		list: {
			padding: 0,
			overflowY: 'auto',
			maxHeight: 'calc(100vh - 220px)'
		},
		empty: {
			display: 'flex',
			flexDirection: 'column',
			justifyContent: 'center',
			alignItems: 'center',
			minHeight: 442,
			padding: theme.spacing ( 3 )
		},
		windowHeader: {
			display: 'flex',
			justifyContent: 'space-between',
			alignItems: 'center'
		},
		title: {
			fontWeight: 300
		},
	}) ),

	CustomButton = withStyles ( theme => ({
		root: {
			color: theme.colors.white,
			borderColor: theme.colors.white,
			textTransform: 'none'
		},
	}) )( Button ),

	AccountItem = withStyles ( theme => ({
		root: {
			alignItems: 'flex-start',
			minHeight: 120
		},
		secondaryAction:  {
			paddingRight: 0
		}
	}) )( ListItemButton ),

	GreyButton = withStyles ( theme => ({
		root: {
			color: theme.colors.darkGrey,
			textTransform: 'none',
			fontWeight: 300
		},
	}) )( Button );

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Waiter, DashboardTile } from 'components';
import { useRequest } from 'hooks';
import makeStyles from '@mui/styles/makeStyles';
import withStyles from '@mui/styles/withStyles';
import { useParams, Link } from "react-router-dom";
import {
	Grid,
	IconButton,
	Chip,
	Paper,
	Box,
	Avatar,
	Typography,
	Tabs,
	Tab,
} from '@mui/material';
import {
	Done,
	Person,
	MonetizationOn,
	AccountBalanceWallet,
	SwapHorizontalCircle,
	Redeem,
	QuestionAnswer,
	GroupAdd,
	Close,
	Visibility,
	TextSnippet,
	Help,
	Download,
	Wallet,
	CheckCircle
} from '@mui/icons-material';
import { ColorButton } from 'components';
import { format, parseISO } from 'date-fns';
import {
	UserDeposits,
	UserWithdrawals,
	UserWallets,
	UserTradeAccounts,
	UserTransfers,
	UserBonus,
	UserProducts,
	UserTickets,
	UserReferrals,
	UserNotes,
	UserRolesAndPermissions
} from 'routes/manager';
import { useDispatch } from 'react-redux';
import { formatPrice } from 'functions';
import { useTranslation } from 'react-i18next';
import actions from 'actions';
import clsx from 'clsx';

const color = {
		'Pending': 'primary',
		'Rejected': 'default',
		'Verified': 'secondary',
		'undefined': 'default'
	};


export default function ManagerUser ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		routes = useMemo (
			() => ([
				t( 'menu.overview' ),
				t( 'menu.accounts' ),
				t( 'menu.deposits' ),
				t( 'menu.withdrawals' ),
				t( 'menu.wallets' ),
				t( 'menu.transfers' ),
				t( 'menu.bonus' ),
				t( 'menu.products' ),
				t( 'menu.referred' ),
				t( 'menu.support' ),
				t( 'menu.notes'),
				t( 'menu.roles' ) + ' and ' + t( 'menu.permissions' ),
			]),
			[ t ]
		),
		roles = useMemo (
			() => ({
				trader: t( 'common.trader' ),
				manager: t( 'common.manager' ),
				admin: t( 'common.admin' ),
				partner: t( 'partner.ib' ),
				affiliate: t( 'partner.affiliate' ),
			}),
			[ t ]
		),
		[ data, setData ] = useState ( {} ),
		[ stats, setStats ] = useState ( false ),
		[ value, setValue ] = useState ( 0 ),
		{ id } = useParams(),
		[ waiter, request ] = useRequest ( 'getUser', false, false, true ),
		[ statusWaiter, statusRequest ] = useRequest ( 'editUserStatus', false, false, true ),
		[ downloadWaiter, downloadRequest ] = useRequest( 'downloadDocuments', false, false, true ),
		[ statsWaiter, statsRequest ] = useRequest ( 'getUserStats', false, false, true ),
		handleStatus = ( id, status ) =>  {
			statusRequest ( id, status )
				.then ( ( { error, response: { result: { status } = {} } = {} } = {} ) => {
					if ( !error && status ) setStats ( stats => ({ ...stats, kyc: { ...stats?.kyc, status } }) )
				} );
		},
		handleDownload = ( id ) => {
			downloadRequest ( id ).then( ( { response: { result: { blob, filename, type = {} } = {} } = {} }) => {
				var fileURL = window.URL.createObjectURL(new File([blob], filename, { type: type }) );
				var tempLink = document.createElement('a');
				tempLink.href = fileURL;
				tempLink.setAttribute('download', filename );
				tempLink.click();
			});
		},
		handleRequest = useCallback(
			() =>
				request ( id )
					.then ( ( { error, response } = {} ) => {
						if(response) {
							setData ( response.result );
						}
				} ),
				[ id, request ]
		),
		handleStats = useCallback(
			() =>
				statsRequest ( id )
					.then ( ( { response } = {} ) => {
						response && setStats ( response.result );
					} ),
				[ id, statsRequest ]
		);

	function changeTab ( index )
	{
		return {
			id: `simple-tab-${ index }`,
			'aria-controls' : `simple-tabpanel-${ index }`
		};
	}

	const handleChange = ( event, newValue ) => {
		if( newValue === 0 ) handleStats();
		setValue ( newValue );
		//history.push ( '/manager/user/' + id + '/' + routes[ newValue ] );
	};

	useEffect (
		() => {
			handleRequest()
			handleStats()
		},
		[ id, handleRequest, handleStats ]
	);

	return (
        <React.Fragment>
			{ !waiter ?
				<div className={ classes.root }>
					<Grid container spacing={ 2 } alignItems="flex-start">
						<Grid item xs={ 6 }>
							<Paper className={ classes.padding }>
								<Grid container>
									<Grid container item xs={ 8 }>
										<Avatar className={ classes.avatar } alt={ data.firstname + ' ' + data.lastname } src={ data.avatar = data.avatar !== null ? data.avatar : '' } />
										<Box>
											<Box className={ classes.title }>
												{ data.locale &&
													<img className={ classes.locale } alt="" src={"https://unpkg.com/language-icons/icons/" + data.locale + ".svg"} />
												}
												<Typography display="inline" variant="h6">{ data.firstname + ' ' + data.lastname }</Typography>
											</Box>
											<Typography variant="subtitle1">{ data.status } { data.roles } { data.verified_at && 'since ' + format ( parseISO(data.verified_at), 'MMMM yyyy' ) }</Typography>
											{ data.referred_by &&
												<Typography variant="subtitle2">{ t('user.referredBy') }: <Link to={ '/user/' + data.refer.id } className={ classes.link }>{data.refer.firstname} {data.refer.lastname}</Link></Typography>
											}
										</Box>
									</Grid>
									<Grid item xs={ 4 }>
										<Typography variant="body2">{ t( 'common.email' ) }: { data.email }</Typography>
										<Typography variant="body2">{ t( 'accounts.phone' ) }: { data.phone }</Typography>
										<Typography variant="body2">{ t( 'profile.whatsapp' ) }: { data.whatsapp ? 'Yes' : 'No' }</Typography>
										<Typography variant="body2">{ t( 'profile.dateOfBirth' ) }: { data.birthday }</Typography>
									</Grid>
								</Grid>
								<br />
								<Grid container>
									<Grid item xs={ 4 }>
										<Typography variant="body2">{ t( 'menu.roles' )  }: { roles[ data.roles ] }</Typography>
										<Typography variant="body2">{ t( 'profile.accountType' ) }: { data?.type?.name } ({ data.currency?.code ?? '' })</Typography>
										{ stats.notes?.total > 0 && <Typography variant="body2">{ t( 'user.alerts' )  }: { stats.notes.last?.comment ?? 'None' } </Typography> }
									</Grid>
									<Grid item xs={ 4 }>
										<Typography variant="body2">{ t( 'profile.country' ) }: { data.country ?? '' }</Typography>
										<Typography variant="body2">{ t( 'profile.state' ) }: { data.state }</Typography>
										<Typography variant="body2">{ t( 'profile.postalCode' ) }: { data.zipcode }</Typography>
									</Grid>
									<Grid item xs={ 4 }>
										<Typography variant="body2">{ t( 'profile.city' ) }: { data.city }</Typography>
										<Typography variant="body2">{ t( 'profile.address' ) }: { data.address }</Typography>
										<Typography variant="body2">{ t( 'partners.promoCodes' ) }: { data?.promos?.map( promo => promo.code ).join(', ') }</Typography>
									</Grid>
								</Grid>
							</Paper>
						</Grid>
						<Grid item xs={ 6 }>
							<Paper className={ clsx ( classes.kyc, classes.paddingHorizontal ) }>
								<Grid container className={ classes.row }>
									<Grid container alignContent="center" item xs={ 5 }>
										<Typography variant="body2">{ t( 'user.kycStatus' ) }:</Typography>
									</Grid>
									<Grid item xs={ 3 }>
										<CustomChip
											target={ stats?.kyc }
											variant="outlined"
											onClick={ undefined }
											clickable={ false }
											{...{ classes }}
										/>
									</Grid>
									<Grid container justifyContent="flex-end" item xs={ 4 }>
										<IconButton
											size="small"
											color="primary"
											onClick={ () => handleStatus ( data.id, 'Pending' ) }
										>
											<Visibility />
										</IconButton>
										<IconButton
											size="small"
											color="secondary"
											onClick={ () => handleStatus ( data.id, 'Verified' ) }
										>
											<Done />
										</IconButton>
										<IconButton
											size="small"
											onClick={ () => handleStatus ( data.id, 'Rejected' ) }
										>
											<Close />
										</IconButton>
									</Grid>
								</Grid>
								<Grid container>
									<Grid container alignContent="center" item xs={ 5 }>
										<Typography variant="body2">{ t( 'user.passportOrID' ) }:</Typography>
									</Grid>
									<Grid item xs={ 3 }>
										<CustomChip target={ stats?.kyc?.passport } {...{ classes, setStats }} />
									</Grid>
								</Grid>
								<Grid container className={ classes.row }>
									<Grid container alignContent="center" item xs={ 5 }>
										<Typography variant="body2">{ t( 'user.photoID' ) }:</Typography>
									</Grid>
									<Grid item xs={ 4 }>
										<CustomChip customLabel={ t( 'common.front' ) } target={ stats?.kyc?.id_front } {...{ classes, setStats }} />
										<CustomChip customLabel={ t( 'common.back' ) } target={ stats?.kyc?.id_back } {...{ classes, setStats }} />
									</Grid>
								</Grid>
								<Grid container className={ classes.row }>
									<Grid container alignContent="center" item xs={ 5 }>
										<Typography variant="body2">{ t( 'profile.proofOfAddressLabel' ) }:</Typography>
									</Grid>
									<Grid item xs={ 3 }>
										<CustomChip target={ stats?.kyc?.proofOfAddress } {...{ classes, setStats }} />
									</Grid>
									<Grid container justifyContent="flex-end" item xs={ 4 }>
										<ColorButton
											variant="contained"
											endIcon={<Download />}
											loading={ downloadWaiter }
											loadingPosition="end"
											onClick={ () => handleDownload ( data.id ) }
										>
											{ t('common.download') }
										</ColorButton>
									</Grid>
								</Grid>
							</Paper>
						</Grid>
					</Grid>
					<br />
					<Grid container>
						<Grid item xs={ 12 }>
							<Paper>
								<StyledTabs  variant="scrollable" value={ value }  onChange={ handleChange } aria-label="User">
									{ routes.map ( ( id, i ) => <StyledTab key={ id } className={ classes.tabs } label={ id } { ...changeTab ( i ) } /> ) }
								</StyledTabs>
								<TabPanel value={ value } index={ 0 }>
									{ !statsWaiter ?
										<Grid container spacing={ 2 }>
											<Grid item xs={ 8 }>
												<Grid container spacing={ 2 }>
													<DashboardTile
														title = { t( 'user.tradeAccounts' ) }
														badgeContent = { stats?.accounts?.total || 0 }
														icon = { <Person fontSize="large" /> }
														rowTitle = { t( 'user.demoAccounts' ) }
														rowValue = { stats?.accounts?.demo || 0 }
														subRowTitle = { t( 'user.liveAccounts' ) }
														subRowValue = { stats?.accounts?.live || 0 }
														onClick = { () => setValue ( 1 ) }
													/>
													<DashboardTile
														title = { t( 'menu.deposits' ) }
														badgeContent = { stats?.deposits?.total || 0 }
														icon = { <MonetizationOn fontSize="large" /> }
														rowTitle = { t( 'user.totalDeposits' ) }
														rowValue = { stats?.deposits?.total || 0 }
														subRowTitle = { t( 'user.depositAmount' ) }
														subRowValue = { stats?.deposits?.currency?.symbol + formatPrice ( stats?.deposits?.amount || 0 ) }
														onClick = { () => setValue ( 2 ) }
													/>
													<DashboardTile
														title = { t( 'menu.withdrawals' ) }
														badgeContent = { stats?.withdrawals?.total || 0 }
														icon = { <AccountBalanceWallet fontSize="large" /> }
														rowTitle = { t( 'user.totalWithdrawals' ) }
														rowValue = { stats?.withdrawals?.total || 0 }
														subRowTitle = { t( 'user.withdrawalAmount' ) }
														subRowValue = { stats?.withdrawals?.amount !== 0 && stats?.withdrawals?.currency?.symbol + formatPrice ( stats?.withdrawals?.amount || 0 ) }
														onClick = { () => setValue ( 3 ) }
													/>
													<DashboardTile
														title = { t( 'menu.wallets' ) }
														badgeContent = { stats?.wallets?.total || 0 }
														icon = { <Wallet fontSize="large" /> }
														subRowTitle = { t( 'menu.wallets' ) }
														subRowValue = { stats?.wallets?.total || 0 }
														onClick = { () => setValue ( 4 ) }
													/>
													<DashboardTile
														title = { t( 'menu.transfers' ) }
														badgeContent = { stats?.transfers?.total || 0 }
														icon = { <SwapHorizontalCircle fontSize="large" /> }
														rowTitle = { t( 'user.totalTransfers' ) }
														rowValue = { stats?.transfers?.total || 0 }
														subRowTitle = { t( 'user.transferAmount' ) }
														subRowValue = { stats?.transfers?.currency?.symbol + formatPrice ( stats?.transfers?.amount || 0 ) }
														onClick = { () => setValue ( 5 ) }
													/>
													<DashboardTile
														title = { t( 'menu.bonus' ) }
														badgeContent = { stats?.bonus?.total || 0 }
														icon = { <Redeem fontSize="large" /> }
														rowTitle = { t( 'user.totalBonuses' ) }
														rowValue = { stats?.bonus?.total || 0 }
														subRowTitle = { t( 'user.bonusAmount' ) }
														subRowValue = { formatPrice ( stats?.bonus?.amount, stats?.bonus?.currency?.symbol ) }
														onClick = { () => setValue ( 6 ) }
													/>
													<DashboardTile
														title = { t( 'menu.support' ) }
														badgeContent = { stats?.support?.tickets || 0 }
														icon = { <QuestionAnswer fontSize="large" /> }
														rowTitle = { t( 'user.totalTickets' ) }
														rowValue = { stats?.support?.tickets || 0 }
														subRowTitle = { t( 'user.totalMessages' ) }
														subRowValue = { stats?.support?.messages || 0 }
														onClick = { () => setValue ( 9 ) }
													/>
													<DashboardTile
														title = { t( 'menu.notes' ) }
														badgeContent = { stats?.notes?.total || 0 }
														icon = { <TextSnippet fontSize="large" /> }
														subRowTitle = { t( 'user.totalNotes' ) }
														subRowValue = { stats?.notes?.total || 0 }
														onClick = { () => setValue ( 10 ) }
													/>
													<DashboardTile
														title = { t( 'menu.roles' ) + '&' + t( 'menu.permissions' ) }
														icon = { <CheckCircle fontSize="large" /> }
														rowTitle = { t( 'menu.roles' ) }
														rowValue = { stats?.roles?.total || 0 }
														subRowTitle = { t( 'menu.permissions' ) }
														subRowValue = { stats?.permissions?.total || 0 }
														onClick = { () => setValue ( 11 ) }
													/>
													<DashboardTile
														title = { t( 'menu.products' ) }
														badgeContent = { stats?.products?.total || 0 }
														icon = { <Help fontSize="large" /> }
														subRowTitle = { t( 'user.totalProducts' ) }
														subRowValue = { stats?.products?.total || 0 }
														onClick = { () => setValue ( 7 ) }
													/>
													<DashboardTile
														title = { t( 'menu.referred' ) }
														badgeContent = { stats?.referred || 0 }
														icon = { <GroupAdd fontSize="large" /> }
														subRowTitle = { t( 'user.totalReferred' ) }
														subRowValue = { stats?.referred || 0 }
														onClick = { () => setValue ( 8 ) }
													/>
												</Grid>
											</Grid>
											<Grid item xs={ 4 }>
												<Paper className={ classes.paddingHorizontal }>
													<Typography variant="h6" color="primary">
														{ data.firstname + ' ' + data.lastname } { t( 'user.actions' ) }:
													</Typography>
													<div className={ classes.log }>
													{ stats?.actions?.map ( ({ id, description }) => (
														<React.Fragment key={ id }>
															{ description }
															<br />
														</React.Fragment>
													) ) }
													</div>
												</Paper>
											</Grid>
										</Grid>
										:
										<Waiter />
									}
								</TabPanel> 
								<TabPanel value={ value } index={ 1 }>
									<UserTradeAccounts user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 2 }>
									<UserDeposits user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 3 }>
									<UserWithdrawals user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 4 }>
									<UserWallets user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 5 }>
									<UserTransfers user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 6 }>
									<UserBonus user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 7 }>
									<UserProducts user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 8 }>
									<UserReferrals user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 9 }>
									<UserTickets user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 10 }>
									<UserNotes user={ data } />
								</TabPanel>
								<TabPanel value={ value } index={ 11 }>
									<UserRolesAndPermissions user={ data } />
								</TabPanel>
							</Paper>
						</Grid>
					</Grid>
				</div>
				:
				<Waiter />
			}
			{ statusWaiter &&
				<Waiter />
			}
		</React.Fragment>
    );
}


function TabPanel ({ children, value, index, ...other })
{
	return (
		<Typography
			component="div"
			role="tabpanel"
			hidden={ value !== index }
			id={ `simple-tabpanel-${ index }` }
			aria-labelledby={ `simple-tab-${ index }` }
			{ ...other }
		>
			{ value === index && <Box px={ 3 } py={ 2 }>{ children }</Box> }
		</Typography>
	);
}

const StyledTabs = withStyles ( theme => ({
	root: {
		borderBottom: '1px solid #ededed',
		paddingLeft: 30
	},
	indicator: {
		display: 'flex',
		justifyContent: 'center',
		backgroundColor: theme.palette.primary.main,
		'& > div': {
			maxWidth: 40,
			width: '100%',
			backgroundColor: '#635ee7'
		}
	}
}) )( Tabs );

const StyledTab = withStyles ( theme => ({
	root: {
		fontWeight: 300,
		textTransform: 'inherit',
		'&:hover': {
			color: theme.palette.primary.main
		},
		'&:focus': {
			color: theme.palette.primary.main
		}
	}
}) )( props => <Tab { ...props } /> );

const useStyles = makeStyles ( theme => ({
	root: {
		flexGrow: 1
	},
	padding: {
		padding: theme.spacing ( 2 )
	},
	paddingHorizontal: {
		paddingTop: theme.spacing ( 0.5 ),
		paddingLeft: theme.spacing ( 2 ),
		paddingRight: theme.spacing ( 2 )
	},
	right: {
		textAlign: 'right'
	},
	flexBox: {
		flex: 1
	},
	reject: {
		color: theme.colors.red,
		borderColor: theme.colors.red
	},
	link: {
		textDecoration: 'none',
		color: 'inherit'
	},
	log: {
		minHeight: '100%',
		maxHeight: 370,
		overflow: 'scroll'
	},
	kyc: {
		paddingBottom: theme.spacing ( 0.5 )
	},
	row: {
		display: 'flex',
		marginTop: theme.spacing ( 1 ),
		marginBottom: theme.spacing ( 1 )
	},
	avatar: {
		height: theme.spacing ( 8 ),
		width: theme.spacing ( 8 ),
		marginLeft: theme.spacing ( 2 ),
		marginRight: theme.spacing ( 3 )
	},
	section: {
		flex: 3
	},
	chip: {
		marginRight: theme.spacing( 1 ),
		'& .MuiChip-label': {
			minWidth: 80,
			textAlign: 'center'
		}
	},
	locale: {
		marginRight: theme.spacing(2),
		width: theme.spacing(4),
		height: theme.spacing(4),
		borderRadius: theme.spacing(4)
	},
	title: {
		display: 'flex',
		marginBottom: theme.spacing(1)
	}
}) );

function CustomChip ({ classes, target, customLabel, setStats, ...rest })
{
	const dispatch = useDispatch(),
		{ t } = useTranslation(),
		onClick = useCallback (
			() => {
				if(target) {
					dispatch (
						actions.openModal (
							'document',
							{ upload: target, setStats }
						)
					);
				}
			},
			[ target, dispatch, setStats ]
		),
		icon = useMemo (
			() => ({
				'Pending': <Visibility />,
				'Rejected': <Close className={ classes.reject } />,
				'Verified': <Done />,
				'undefined': <Close />,
			}),
			[ classes ]
		),
		label = useMemo (
			() => ({
				'Pending': t( 'status.pending' ),
				'Rejected': t( 'status.rejected' ),
				'Verified': t( 'status.verified' ),
				'undefined': t( 'status.none' ),
			}),
			[ t ]
		),
		className = useMemo (
			() => ({
				'Pending': classes.chip,
				'Rejected': clsx ( classes.chip, classes.reject ),
				'Verified': classes.chip,
				'undefined': classes.chip,
			}),
			[ classes ]
		);

	return (
		<Chip
			className={ className[ target?.status ] }
			label={ ( target?.status && customLabel ) || label[ target?.status ] }
			color={ color[ target?.status ] }
			icon={ icon[ target?.status ] }
			variant="outlined"
			clickable={ !!target?.status }
			{...{ onClick }}
			{ ...rest }
		/>
	);
}

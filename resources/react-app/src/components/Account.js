import React, { useState } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import withStyles from '@mui/styles/withStyles';
import { Box, Typography, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tab, Tabs } from '@mui/material';
import { AccountDeposits, Withdrawal, Transfer, Refill, TradeHistory } from 'components';
import { useTranslation } from 'react-i18next';


export default function Account({ account }) {
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ value, setValue ] = useState ( 0 ),
		routes = [
			{
				name:'history',
				label:t( 'account.history.header' ),
			},
			{
				name: 'deposits',
				label: t( 'menu.deposits' )
			},
			{	name: 'withdrawals',
				label: t( 'menu.withdrawals' )
			},
			{	name: 'transfers',
				label: t( 'account.transfers.header' )
			},
		],
		demoRoutes = [
			{
				name:'history',
				label:t( 'account.history.header' ),
			},
			{	name: 'refills',
				label: t( 'account.refills' )
			},
		];

	function changeTab ( index )
	{
		return {
			id: `simple-tab-${ index }`,
			'aria-controls' : `simple-tabpanel-${ index }`
		};
	}

	const handleChange = ( event, newValue ) => {
		setValue ( newValue );
		//history.push ( '/manager/user/' + id + '/' + routes[ newValue ] );
	};

	return (
		<Box className={ classes.box }>
			<TableContainer className={ classes.padding }>
				<Table className={classes.table} size="small" aria-label="simple table">
					<TableHead>
						<TableRow>
							<TableCell><Typography variant="h6" color="primary">{ t( 'account.accountType' ) }</Typography></TableCell>
							<TableCell><Typography variant="h6" color="primary">{ t( 'account.balance' ) }</Typography></TableCell>
							<TableCell><Typography variant="h6" color="primary">{ t( 'account.credit' ) }</Typography></TableCell>
							<TableCell><Typography variant="h6" color="primary">{ t( 'account.equity' ) }</Typography></TableCell>
							<TableCell><Typography variant="h6" color="primary">{ t( 'account.margin' ) }</Typography></TableCell>
							<TableCell><Typography variant="h6" color="primary">{ t( 'account.freeMargin' ) }</Typography></TableCell>
							<TableCell><Typography variant="h6" color="primary">{ t( 'common.leverage' ) }</Typography></TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						<TableRow>
							<TableCell className={ classes.noborder }>
								{ account.IsDemo ? 'Demo' : 'Live'}
							</TableCell>
							<TableCell className={ classes.noborder }>
								{ account.Currency.symbol }{ account.Balance.toFixed(2) }
							</TableCell>
							<TableCell className={ classes.noborder }>
								{ account.Currency.symbol }{ account.Credit.toFixed(2) }
							</TableCell>
							<TableCell className={ classes.noborder }>
								{ account.Currency.symbol }{ account.Equity.toFixed(2) }
							</TableCell>
							<TableCell className={ classes.noborder }>
								{ account.Currency.symbol }{ account.Margin.toFixed(2) }
							</TableCell>
							<TableCell className={ classes.noborder }>
								{ account.Currency.symbol }{ account.FreeMargin.toFixed(2) }
							</TableCell>
							<TableCell className={ classes.noborder }>
								{ account.Leverage.name }
							</TableCell>
							<TableCell className={ classes.noborder }></TableCell>
						</TableRow>
					</TableBody>
				</Table>
			</TableContainer>
			<Grid container>
				<Grid item xs={ 12 }>
					<StyledTabs value={ value } variant="scrollable" onChange={ handleChange } aria-label="User">
						{ account.IsDemo ?
							demoRoutes.map ( ( route, i ) => <StyledTab key={ route.name } className={ classes.tabs } label={ route.label } { ...changeTab ( i ) } /> )
							:
							routes.map ( ( route, i ) => <StyledTab key={ route.name } className={ classes.tabs } label={ route.label } { ...changeTab ( i ) } /> )//route.name === id ) } { ...changeTab ( i ) } /> )
						}
					</StyledTabs>
					<TabPanel value={ value } index={ 0 }>
						<TradeHistory {...{ account }} />
					</TabPanel>
					<TabPanel value={ value } index={ 1 }>
						{ account.IsDemo ?
							<Refill {...{ account }} />
							:
							<AccountDeposits {...{ account }} />
						}
					</TabPanel>
					<TabPanel value={ value } index={ 2 }>
						<Withdrawal {...{ account }} />
					</TabPanel>
					<TabPanel value={ value } index={ 3 }>
						<Transfer {...{ account }} />
					</TabPanel>
				</Grid>
			</Grid>
		</Box>
		)
}

function TabPanel ({ children, value, index, ...other })
{
	return (
		<React.Fragment>
			{ value === index && <Box p={1}>{ children }</Box> }
		</React.Fragment>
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
}) )( Tabs ),
StyledTab = withStyles ( theme => ({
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
}) )( props => <Tab { ...props } /> ),
useStyles = makeStyles((theme) => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0,
	},
	paper: {
		borderColor: '#DDDDDD',
	},
	noborder: {
		border: 'none'
	},
	padding: {
		paddingTop: theme.spacing(1),
		paddingLeft: theme.spacing(3),
	},
	card: {
		padding: 30,
		textAlign: 'center'
	},
	empty: {
		marginTop: 20,
		marginBottom: 20,
		fontWeight: 300,
		textAlign: 'center'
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
	news: {
		height: 315,
	},
	window: {
		paddingTop: 10,
		paddingLeft: 20,
		paddingRight: 20,
		minHeight: 315,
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
		fontSize: 120,
	},
	box: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'flex-start',
		minHeight: 442,
	},
	table: {
		marginBottom: theme.spacing(3)
	},
}));
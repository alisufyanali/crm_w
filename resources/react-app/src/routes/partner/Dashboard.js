import React, { useState, useCallback, useEffect } from 'react';
import {
	Box,
	Tab,
	Tabs,
	Grid
} from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import Add from '@mui/icons-material/Add';
import {
	IBCommissions,
	AffiliateCommissions,
	DepositCommissions,
	ProfitLossCommissions,
	LatestTrades,
	PerClient,
	PerSymbol,
	OpenClosed
} from 'routes/partner';
import { Waiter, Icon, ColorButton } from 'components';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import actions from 'actions';


export default React.memo ( Dashboard );

function Dashboard ()
{
	const [ value, setValue ] = useState(0),
		classes = useStyles(),
		dispatch = useDispatch(),
		user = useSelector ( ({ user }) => user ),
		{ t } = useTranslation(),
		[ accounts, setAccounts ] = useState([]),
		[ login, setLogin ] = useState(null),
		[ kickoff, setKickoff ] = useState ( 0 ),
		[ accountsWaiter, accountsRequest ] = useRequest ( 'getAccounts', false, false, true ),
		handleChange = useCallback (
			( event, newValue ) => setValue ( newValue ),
			[]
		);

	useEffect (
		() => {
			accountsRequest ()
				.then ( ( { error, response: { result } = {} }) => {
					result && setAccounts ( result );
				} );
		},
		[ accountsRequest, kickoff ]
	);

	return (
        <React.Fragment>
			{ user.roles.findIndex(role => role.match ( 'affiliate' ) ) !== -1 &&
			<React.Fragment>
				<StyledTabs
					textColor="primary"
					indicatorColor="primary"
					value={ value }
					onChange={ handleChange }
					variant="scrollable"
					scrollButtons="auto"
					aria-label="Choose promo tab"
				>
					<StyledTab label="Overview" { ...changeTab ( 0 ) } />
					{ user.affiliateAccounts.length > 0 && <StyledTab label="Commissions per deposit" { ...changeTab ( 1 ) } /> }
					{ user.affiliateAccounts.length > 0 && <StyledTab label="Commissions per trades" { ...changeTab ( 2 ) } /> }
					{ user.affiliateAccounts.length > 0 && <StyledTab label="Profit / Loss commission" { ...changeTab ( 3 ) } /> }
				</StyledTabs>
				<TabPanel index={ 0 } {...{ value }}>
					<AffiliateCommissions />
				</TabPanel>
				<TabPanel index={ 1 } {...{ value }}>
					<DepositCommissions />
				</TabPanel>
				<TabPanel index={ 2 } {...{ value }}>
					<PerClient />
				</TabPanel>
				<TabPanel index={ 3 } {...{ value }}>
					<ProfitLossCommissions />
				</TabPanel>
			</React.Fragment>
			}
			{ user.roles.findIndex(role => role.match ( 'partner' ) ) !== -1 ?
				user.affiliateAccounts.length > 0 ?
					<React.Fragment>
						<StyledScrollableTabs
							textColor="primary"
							indicatorColor="primary"
							variant="scrollable"
							scrollButtons="auto"
							value={ value }
							onChange={ handleChange }
							aria-label="Choose promo tab"
						>
							<StyledTab label={ t('partner.allCommissions') } { ...changeTab ( 0 ) } />
							<StyledTab label={ t('partner.perClient') } { ...changeTab ( 1 ) } />
							<StyledTab label={ t('partner.perSymbol') } { ...changeTab ( 2 ) } />
							<StyledTab label={ t('partner.latestTrades') } { ...changeTab ( 3 ) } />
							<StyledTab label={ t('partner.openTrades') } { ...changeTab ( 4 ) } />
							<StyledTab label={ t('partner.closedTrades') } { ...changeTab ( 5 ) } />
						</StyledScrollableTabs>
						<TabPanel index={ 0 } {...{ value }}>
							<IBCommissions />
						</TabPanel>
						<TabPanel index={ 1 } {...{ value }}>
							<PerClient />
						</TabPanel>
						<TabPanel index={ 2 } {...{ value }}>
							<PerSymbol />
						</TabPanel>
						<TabPanel index={ 3 } {...{ value }}>
							<LatestTrades />
						</TabPanel>
						<TabPanel index={ 4 } {...{ value }}>
							{ accountsWaiter ? <Waiter /> : <OpenClosed {...{ closed: false, accounts, login, setLogin }} /> }
						</TabPanel>
						<TabPanel index={ 5 } {...{ value }}>
							{ accountsWaiter ?  <Waiter /> : <OpenClosed {...{ closed: true, accounts, login, setLogin }} /> }
						</TabPanel>
					</React.Fragment>
				:
				<Grid container spacing={ 2 } className={ classes.minHeight }>
					<Grid item xs={ 12 } container justifyContent="center" alignItems="center">
						<Box className={ classes.empty }>
							<Icon icon="empty" size={ 150 } />
							<ColorButton
								variant="contained"
								color="secondary"
								className={ classes.button }
								onClick={ () => dispatch ( actions.openModal ( 'affiliate', { refresh: () => setKickoff ( n => n + 1 ) } ) ) }
								startIcon={<Add />}
							>
								{ user.roles.findIndex(role => role.match ( 'affiliate' ) ) !== -1 ? t('partners.affiliateAccount') : t('partners.ibAccount') }
							</ColorButton>
						</Box>
					</Grid>
				</Grid>
				:
				<Box/>
			}
		</React.Fragment>
    );
}

function TabPanel ( props )
{
	const { children, value, index, ...other } = props;

	return (
		<div
			role="tabpanel"
			hidden={value !== index}
			id={`simple-tabpanel-${index}`}
			aria-labelledby={`simple-tab-${index}`}
			{...other}
		>
			{value === index && (
				<Box>
					{ children }
				</Box>
			)}
		</div>
	);
}

const changeTab = index => ({
	id: `simple-tab-${ index }`,
	'aria-controls': `simple-tabpanel-${ index }`
}),
StyledTabs = withStyles ( theme => ({
	root: {
		borderBottom: '1px solid #ededed',
		paddingLeft: 40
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
StyledScrollableTabs = withStyles ( theme => ({
	root: {
		borderBottom: '1px solid #ededed'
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
		textTransform: 'none',
		fontWeight: 300,
		'&:hover': {
			color: theme.palette.primary.main
		},
		'&:focus': {
			color: theme.palette.primary.main
		}
	}
}) )( props => <Tab { ...props } /> );

const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
	status: {
		background: theme.palette.primary.light,
		color: theme.colors.white
	},
	right: {
		textAlign: 'right'
	},
	minHeight: {
		minHeight: '50vh'
	},
	empty: {
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
		minHeight: 442,
		padding: theme.spacing ( 3 )
	},
	button: {
		marginTop: theme.spacing ( 3 )
	}
}) );
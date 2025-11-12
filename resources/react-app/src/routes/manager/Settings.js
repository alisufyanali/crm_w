import React, { useState, useEffect, useMemo } from 'react';
import { Box, Container, Grid, Paper, Typography, Tabs, Tab } from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import theme from 'theme';
import {
	ProductSettings,
	LeverageSettings,
	WhitelabelSettings,
	ServerSettings,
	BlockedCountriesSettings,
	WhitelistIPSettings,
	GroupSettings,
	AccountTypeSettings,
	DownloadSettings,
	FaqSettings,
	RoleSettings,
	PermissionSettings,
	CurrencySettings,
	EmailSettings,
	OtherSettings,
	CommissionSettings,
	LeadsSettings
} from 'routes/manager';


function TabPanel(props) {
	const { children, value, index, ...other } = props;


	return (
		<Typography
			component="div"
			role="tabpanel"
			hidden={value !== index}
			id={`simple-tabpanel-${index}`}
			aria-labelledby={`simple-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Typography>
	);
}

export default React.memo ( ManagerSettings );

function ManagerSettings ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		routes = useMemo (
			() => (
				[
					t( 'menu.products' ),
					t( 'menu.currencies' ),
					t( 'common.leverage'),
					t( 'menu.whitelabels' ),
					t( 'menu.servers' ),
					t( 'menu.blockedCountries' ),
					t( 'menu.whitelistIp' ),
					t( 'menu.groups' ),
					t( 'menu.accountTypes' ),
					t( 'menu.leads' ),
					t( 'menu.commissions' ),
					t( 'menu.emails' ),
					t( 'menu.downloads' ),
					t( 'menu.faq' ),
					t( 'menu.roles' ),
					t( 'menu.permissions' ),
					t( 'menu.settings' )
				]
			),
			[ t ]
		),
		routeComponents = useMemo (
			() => (
				[
					<ProductSettings />,
					<CurrencySettings />,
					<LeverageSettings />,
					<WhitelabelSettings />,
					<ServerSettings />,
					<BlockedCountriesSettings />,
					<WhitelistIPSettings />,
					<GroupSettings />,
					<AccountTypeSettings />,
					<LeadsSettings />,
					<CommissionSettings />,
					<EmailSettings />,
					<DownloadSettings />,
					<FaqSettings />,
					<RoleSettings />,
					<PermissionSettings />,
					<OtherSettings />
				]
			), []
		),
		[ value, setValue ] = useState ( 0 ),
		{ id } = useParams(),
		navigate = useNavigate();

	function changeTab ( index ) {
		return {
			id: `simple-tab-${index}`,
			'aria-controls': `simple-tabpanel-${index}`,
		};
	}

	const handleChange = ( event, newValue ) => {
		setValue ( newValue );
		navigate ( '/settings/' + routes[ newValue ] );

	};

	const StyledTabs = withStyles({
		root: {
			borderBottom: '1px solid #ededed',
		},
		indicator: {
			display: 'flex',
			justifyContent: 'center',
			backgroundColor: theme.palette.primary.main,
			'& > div': {
				maxWidth: 40,
				width: '100%',
				backgroundColor: '#635ee7',
			},
		},
	})(Tabs);

	const StyledTab = withStyles(theme => ({
		root: {
			fontWeight: 300,
			textTransform: 'inherit',
			'&:hover': {
				color: theme.palette.primary.main,
			},
			'&:focus': {
				color: theme.palette.primary.main,
			}
		}
	}))(props => <Tab { ...props } />);

	useEffect (
		() => {
			const index = routes.indexOf ( id );

			setValue ( index );
		},
		[ id, routes ]

	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 3 }>
				<Grid item xs={ 12 }>
					<Paper className={ classes.paper }>
						<StyledTabs variant="scrollable" scrollButtons={ true } value={value}  onChange={ handleChange } aria-label="Settings">
							{ routes.map( ( id, i ) => <StyledTab key={ id } className={ classes.tabs } label={ id } { ...changeTab ( i ) } />)}
						</StyledTabs>
						{ routeComponents.map ( ( component, i ) =>	
							<TabPanel key={ i } value={ value } index={ i }>
								{ component }
							</TabPanel>
						) }
					</Paper>
				</Grid>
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
	paper: {
		minHeight: 'calc(100vh - 171px)'
	},
}) );

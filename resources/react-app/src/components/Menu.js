import React, { useMemo } from 'react';
import { Button, Grid, Container, Badge } from '@mui/material';
import { withStyles, makeStyles } from '@mui/styles';
import {
	Dashboard,
	GetApp,
	Settings,
	Timeline,
	MonetizationOn,
	QuestionAnswer,
	AccountBalanceWallet,
	SwapHorizontalCircle
} from '@mui/icons-material';
import { Icon, Deposit, AffiliateMenu } from 'components';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';


export default React.memo ( Menu );

function Menu ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		user = useSelector ( ({ user }) => user ),
		{ permissions = {} } = user || {};
		const menu = useMemo (
			() => ([
				{
					name: t( 'menu.dashboard' ),
					link: '/dashboard',
					icon: <Dashboard />
				},
				{
					name: t( 'menu.accounts' ),
					link: '/accounts',
					icon: <Icon icon="accountColor" size={ 16 } />
				},
				{
					name: t( 'menu.downloads' ),
					link: '/downloads',
					icon: <GetApp />,
					permission: 'downloads'
				},
				{
					name: t( 'menu.partner' ),
					link: '/partner',
					icon: <MonetizationOn />,
					permission: 'partner'
				},
				{
					name: t( 'menu.leads' ),
					link: '/leads',
					icon: <LocalFireDepartmentIcon />,
					permission: 'manager-leads'
				},
				{
					name: t( 'menu.users' ),
					link: '/users',
					icon: <Icon icon="accountColor" size={ 16 } />,
					permission: 'manager-users'
				},
				{
					name: t( 'menu.deposits' ),
					link: '/deposits',
					icon: <MonetizationOn />,
					permission: 'manager-deposits'
				},
				{
					name: t( 'menu.withdrawals' ),
					link: '/withdrawals',
					icon: <AccountBalanceWallet />,
					permission: 'manager-withdrawals'
				},
				{
					name: t( 'menu.transfers' ),
					link: '/transfers',
					icon: <SwapHorizontalCircle />,
					permission: 'manager-transfers'
				},
				{
					name: t( 'menu.partners' ),
					link: '/partners',
					icon: <MonetizationOn />,
					permission: 'manager-partners'
				},
				{
					name: t( 'menu.support' ),
					link: '/support',
					icon: <QuestionAnswer />
				},
				{
					name: t( 'menu.reports' ),
					link: '/reports',
					icon: <Timeline />,
					permission: 'manager-settings'
				},
				{
					name: t( 'menu.settings' ),
					link: '/settings',
					icon: <Settings />,
					permission: 'manager-settings'
				}
			]),
		[ t ]
	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container justifyContent="space-between" columnSpacing={ 2 } spacing={ 2 }>
				<Grid item xs={ 12 } md={ user.roles.findIndex(role => role.match ( 'trader|affiliate|partner' ) ) !== -1 ? 7 : 12 } container justifyContent="space-between"> 
					{ menu.map ( item => ( item.permission && !permissions[ item.permission ] ) ? null :
						item.externalLink ?
							<Grid item key={ item.name }>
								<MenuButton key={ item.name } href={ item.link } target="_blank" className={ classes.btn } startIcon={ item.icon }>
									{ item.name }
								</MenuButton>
							</Grid>
							:
							<Grid key={ item.name }>
								<NavLink key={ item.name } className={ classes.link } activeclassname={ classes.active } to={ item.link }>
									{ item.link === '/support' && user.unread_tickets !== 0 ?
										<MenuButton className={ classes.btn } startIcon={ <Badge badgeContent={ user.unread_tickets } color="warning"> { item.icon } </Badge> }>
											{ item.name }
										</MenuButton>
									:
										<MenuButton className={ classes.btn } startIcon={ item.icon }>
											{ item.name }
										</MenuButton>
									}
								</NavLink>
							</Grid>
					) }
				</Grid>
				{ user.roles.findIndex(role => role.match ( 'trader' ) ) !== -1 &&
					<Grid item>
						<Deposit button={
							<DepositButton color="secondary" variant="contained">
								{ t( 'menu.deposit' ) }
							</DepositButton>
						} />
					</Grid>
				}
				{ user.roles.findIndex(role => role.match ( 'affiliate|partner' ) ) !== -1 &&
					<AffiliateMenu  />
				}
			</Grid>
		</Container>
	)
}

const useStyles = makeStyles ( theme => ({
	container: {
		paddingLeft: 0,
		paddingRight: 0,
		paddingTop: theme.spacing( 1 ),
		paddingBottom: theme.spacing( 1 )
	},
	icon: {
		color: theme.colors.darkGrey
	},
	link: {
		textDecoration: 'none'
	},
	btn: {
		textDecoration: 'none'
	},
	active: {
		'& span': {
			color: theme.colors.menu,
			fill: theme.colors.menu
		}
	}
}) );

const MenuButton = withStyles ( theme => ({
	root: {
		textTransform: 'none',
		fontWeight: 300,
		'&:hover': {
			color: theme.palette.primary.main
		},
	},
}) )( Button );


const DepositButton = withStyles ( theme => ({
	root: {
		textTransform: 'none',
		color: theme.colors.white,
	},
}) )( Button );

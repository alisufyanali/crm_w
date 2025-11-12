import React from 'react';
import { Container, Grid, Paper, Typography, Card, CardActionArea } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import {
	QuestionAnswer,
	MonetizationOn,
	TrendingUp,
	Label,
	Storage,
	Group,
	SwapHorizontalCircle,
	AccountBalanceWallet,
	AccountCircle,
	SupervisorAccount,
	Stars,
	LockOpen
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';


export default function Manager ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		shortcuts = [
			{
				link: '/accounts',
				name: t( 'menu.accounts' ),
				Icon: AccountCircle
			},
			{
				link: '/deposits',
				name: t( 'menu.deposits' ),
				Icon: MonetizationOn
			},
			{
				link: '/withdrawals',
				name: t( 'menu.withdrawals' ),
				Icon: AccountBalanceWallet
			},
			{
				link: '/transfers',
				name: t( 'menu.transfers' ),
				Icon: SwapHorizontalCircle
			},
			{
				link: '/settings/products',
				name: t( 'menu.products' ),
				Icon: TrendingUp
			},
			{
				link: '/settings/whitelabels',
				name: t( 'menu.whitelabels' ),
				Icon: Label
			},
			{
				link: '/settings/servers',
				name: t( 'menu.servers' ),
				Icon: Storage
			},
			{
				link: '/settings/groups',
				name: t( 'menu.groups' ),
				Icon: Group
			},
			{
				link: '/support',
				name: t( 'menu.support' ),
				Icon: QuestionAnswer
			},
			{
				link: '/partners',
				name: t( 'menu.partners' ),
				Icon: Stars
			},
			{
				link: '/settings/roles',
				name: t( 'menu.roles' ),
				Icon: SupervisorAccount
			},
			{
				link: '/settings/permissions',
				name: t( 'menu.permissions' ),
				Icon: LockOpen
			},
		];

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 2 }>
				<Grid item md={ 12 } lg={ 8 }>
					<Grid container spacing={ 3 }>
						{ shortcuts.map( ( { link, name, Icon } ) =>
						<Grid item xs={ 6 } sm={ 4 } md={ 3 } key={ name }>
							<Card>
								<CardActionArea>
									<Link to={ link } className={ classes.link }>
										<Paper className={ classes.card }>
											<Icon className={ classes.icon } />
											<Typography variant="h6" className={ classes.box }>
												{ name }
											</Typography>
										</Paper>
									</Link>
								</CardActionArea>
							</Card>
						</Grid>
						) }
					</Grid>
				</Grid>
				<Grid item xs={ 12 } lg={ 4 }>
					<Paper className={ classes.status }>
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
		minHeight: 'calc(100vh - 330px)'
	},
	card: {
		color: theme.palette.primary.main,
		padding: theme.spacing (3),
		textAlign: 'center',
		'&:hover': {
			background: theme.palette.primary.main,
			color: theme.colors.white,
			'& .MuiSvgIcon-root': {
				fill: theme.colors.white
			}
		}
	},
	status: {
		height: 'calc(100vh - 230px)',
		overflow: 'scroll'
	},
	title: {
		fontWeight: 300
	},
	icon: {
		fill: theme.palette.primary.main,
		fontSize: 100,
		'@media (max-width: 414px)': {
			fontSize: 48
		}
	},
	box: {
		marginTop: 15,
		fontWeight: 300
	},
	link: {
		textDecoration: 'none'
	}
}) );

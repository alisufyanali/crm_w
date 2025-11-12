import React from 'react';
import {
    Typography,
    Button,
    IconButton,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import withStyles from '@mui/styles/withStyles';
import {
	Refresh
} from '@mui/icons-material';
import { Icon } from 'components';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const CustomButton = withStyles ( theme => ({
	root: {
		color: theme.colors.white,
		background: theme.palette.secondary.main,
			'&:hover': {
				background: theme.palette.secondary.main
			},
		textTransform: 'none',
		paddingLeft: 20,
		paddingRight: 20,
	}
}) )( Button );

const cmds = [
	'Buy',
	'Sell',
	'BuyLimit',
	'SellLimit',
	'BuyStop',
	'SellStop',
	'Balance',
	'Credit',
	'Deposit',
	'Withdrawal'
];


export default React.memo ( Activity );

function Activity ()
{
	const classes = useStyles (),
		{ waiter, activity } = useSelector ( st => st.user ),
		{ t } = useTranslation(),
		accounts = Object.keys(activity);
		
	return (
		<Paper className={ classes.window }>
			<div className={ classes.windowHeader }>
				<Typography className={ classes.title } color="primary" variant="h6">{ t( 'activity.header' ) }</Typography>
				<IconButton aria-label="refresh" size="small">
					<Refresh color="primary" />
				</IconButton>
			</div>
			<Divider />
			{ !waiter && accounts.length > 0 ?
				<TableContainer className={ classes.table }>
					<Table size="small" className={classes.table} aria-label="simple table">
						<TableHead>
							<TableRow>
								<TableCell>{ t('account.history.openTime') }</TableCell>
								<TableCell>{ t('common.account') }</TableCell>
								<TableCell>{ t('account.history.command') }</TableCell>
								<TableCell>{ t('account.history.symbol') }</TableCell>
								<TableCell align="right">{ t('account.history.profit') }</TableCell>
							</TableRow>
						</TableHead>
					<TableBody>
					{ accounts.map( (acc) => 
						activity[acc].map( (account) =>
						<TableRow key={ account.Order }>
							<TableCell>{ account.OpenTime }</TableCell>
							<TableCell>{ acc }</TableCell>
							<TableCell>{ cmds[ account.Command ] }</TableCell>
							<TableCell>{ account.Symbol }</TableCell>
							<TableCell align="right">{ account.Profit }</TableCell>
						</TableRow>
						)
					)}
					</TableBody>
				</Table>
			</TableContainer>
			:
			<div className={ classes.windowInside }>
				<Icon icon="empty" color="primary" size={ 100 } />
				<Typography color="primary" variant="h5" className={ classes.empty }>
					{ t( 'activity.empty' ) }
				</Typography>
				<Link className={ classes.link } to="/accounts">
					<CustomButton>
						{ t( 'activity.action' ) }
					</CustomButton>
				</Link>
			</div>
			}
		</Paper>
	);
}


const useStyles = makeStyles ( theme => ({
	windowHeader: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		paddingTop: theme.spacing(1),
		paddingLeft: theme.spacing(2),
		paddingRight: theme.spacing(2),
	},
	windowInside: {
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		flexDirection: 'column',
		padding: theme.spacing(3)
	},
	link: {
		textDecoration: 'none'
	},
	table: {
		width: '100%',
		maxHeight: 280,
	},
	window: {
		minHeight: 320,
		'@media (max-width: 414px)': {
			minHeight: 0
		}
	},
	empty: {
		marginTop: theme.spacing(2),
		marginBottom: theme.spacing(2),
		fontWeight: 300,
		textAlign: 'center'
	},
}) );

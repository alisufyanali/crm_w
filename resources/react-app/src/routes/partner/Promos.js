import React, { useEffect } from 'react';
import {
    Typography,
    Container,
    Grid,
    Chip,
    Divider,
    Paper,
    List,
    ListItemText,
	ListItemButton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useNavigate, useParams, Outlet } from 'react-router-dom';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Waiter } from 'components';
import actions from 'actions';
import { format, parseISO } from 'date-fns';
import clsx from 'clsx';


export default React.memo ( Promos );

function Promos ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		navigate = useNavigate(),
		{ waiter, promos } = useSelector ( st => st.promo, shallowEqual ),
		user = useSelector ( st => st.user ),
		{ code } = useParams(),
		isTrader = user.roles.findIndex(role => role.match ( 'affiliate|partner' ) ) === -1;

	useEffect (
		() => {
			dispatch (
				actions.promosRequest()
			);
		},
		[ dispatch ]
	);
	
	return (
        <Container className={ classes.container } maxWidth={ false }>
			<Grid container justifyContent="center" spacing={ 3 }>
				<Grid item xs={ isTrader ? 9 : 12 }>
					<Paper className={ classes.paper }>
						<Grid container justifyContent="center">
							<Grid item className={ classes.relative } xs={ 12 } md={ 3 }>
								<List component="nav" className={ classes.list }>
									<div className={ classes.header }>
										<Typography className={ classes.title } variant="h6" color="primary">
											{ t( 'partners.promoCodes' ) }
										</Typography>
									</div>
									<ListItemButton key="dashboard" divider selected={ !code } className={ clsx ( classes.addGrey ) }>
										<ListItemText primary={ t( 'menu.dashboard' ) } onClick={ () => navigate ( '/partner/' ) } />
									</ListItemButton>
									<div className={ classes.header }>
										<div className={ classes.promocode }>
											<Typography variant="subtitle1">{ t( 'partners.allPromoCodes' ) }</Typography>
										</div>
									</div>
									{ promos.map ( promo =>
										<ListItemButton
											key={ promo.id }
											className={ clsx ( classes.addGrey, classes.promo ) }
											divider
											selected={ promo.code === code }
											onClick={ () => navigate ( `/partner/${ promo.code }` ) }
										>
											<div className={ classes.promocode }>
												<Typography variant="subtitle1">{ promo.name }</Typography>
												<Typography variant="body2">{ t( 'partners.created' ) }: {  format ( parseISO( promo.created_at ), 'dd/MM/yyyy' ) }</Typography>
											</div>
											<div>
												<Chip className={ classes.promoBox } label={ promo.code } variant="outlined" />
											</div>
										</ListItemButton>
									) }
									<ListItemButton key="new" divider className={ clsx ( classes.addGrey, classes.center ) }>
										<ListItemText primary={ '+ ' + t( 'partners.newPromoCode' ) } onClick={ () => navigate ( '/partner/new' ) } />
									</ListItemButton>
								</List>
								{ waiter &&
									<Waiter />
								}
							</Grid>
							<Grid item className={ classes.relative } xs={ 12 } md={ 9 }>
    							<Outlet />
							</Grid>
						</Grid>
					</Paper>
				</Grid>
				{ isTrader &&
					<Grid item xs={ 3 }>
						<Paper className={ classes.paper }>
							<Grid container>
								<Grid item xs={ 12 }>
									<Typography className={ clsx ( classes.title, classes.padding ) } variant="h6" color="primary">
										Bonus balance: { user.bonus }
									</Typography>
								</Grid>
							</Grid>
							<Divider />
							<TableContainer component={ Grid }>
								<Table>
									<TableHead>
										<TableRow>
											<TableCell>Amount</TableCell>
											<TableCell>Comment</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
									{ user.bonus_histories.map((row) => (
										<TableRow key={row.id}>
											<TableCell>{row.amount}</TableCell>
											<TableCell>{row.comment}</TableCell>
										</TableRow>
									)) }
									</TableBody>
								</Table>
							</TableContainer>
						</Paper>
					</Grid>
				}
			</Grid>
		</Container>
    );
}

const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0
	},
	relative: {
		position: 'relative'
	},
	padding: {
		paddingTop: theme.spacing ( 1 ),
		paddingBottom: theme.spacing ( 1 ),
		paddingRight: theme.spacing ( 2 ),
		paddingLeft: theme.spacing ( 2 )
	},
	paper: {
		minHeight: 'calc(100vh - 330px)'
	},
	center: {
		textAlign: 'center'
	},
	right: {
		textAlign: 'right'
	},
	title: {
		fontWeight: 300
	},
	list: {
		padding: 0,
		borderRight: '1px solid #CCC',
		minHeight: 600,
		'@media (max-width: 414px)': {
			minHeight: 0
		},
		height: '100%'
	},
	header: {
		display: 'flex',
		alignItems: 'center',
		paddingLeft: theme.spacing( 2 ),
		borderBottom: '1px solid #ededed',
		height: 49
	},
	promo: {
		justifyContent: 'space-between'
	},
	promoBox: {
		alignSelf: 'flex-end',
		textAlign: 'right',
		padding: theme.spacing(1),
		fontWeight: 'bold',
		color: theme.palette.primary.main,
		border: '1px solid' + theme.palette.primary.main,
	},
}) );

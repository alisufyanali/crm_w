import React, { useState, useEffect } from 'react';
import {
	Grid,
	Box,
	Typography,
	Divider,
	Paper
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import Add from '@mui/icons-material/Add';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { TableWidget, PieComponent, Waiter, Icon, ColorButton } from 'components';
import { prepareReferrals, prepareCommissions } from 'functions';
import { useRequest } from 'hooks';
import actions from 'actions';
import clsx from 'clsx';


export default function AffiliateCommissions ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState([]),
		dispatch = useDispatch(),
		user = useSelector ( ({ user }) => user ),
		[ kickoff, setKickoff ] = useState ( 0 ),
		[ waiter, request ] = useRequest ( 'getSummary', false, false, true ),
		summaryLocales = {
			'balance': t('partners.balance'),
			'bonus': t('partners.bonus'),
			'credit': t('account.credit'),
			'freeMargin': t('account.freeMargin')
		},
		referralLocales = {
			'total': t('partners.total'),
			'kyc': t('partners.kyc'),
			'credited': t('partners.credited'),
			'earned': t('partners.earned'),
		},
		commissionLocales = {
			'deposits': t( 'partners.deposits' ),
			'trades': t( 'partners.trades' ),
			'profitloss': t( 'partners.profitloss' ),
			'total': t('partners.total'),
		},
		conditions = {
			'trades': t('partners.trades') + ' ' + t('partner.commission').toLowerCase(),
			'deposits': t('partners.deposits') + ' ' + t('partner.commission').toLowerCase(),
			'profitloss': t('partners.profitloss') + ' ' + t('partner.commission').toLowerCase(),
			'newAccount': t('partners.newAccount') + ' ' + t('menu.bonus').toLowerCase()
		};

	useEffect (
		() => {
			request ()
				.then ( ( { error, response: { result } = {} }) => {
					setData ( result );
				} );
		},
		[ request, kickoff ]
	);


	return (
        <React.Fragment>
			{ waiter ?
				<Waiter />
				:
				<React.Fragment>
					{ data != null ?
					<React.Fragment>
						<Grid container spacing={ 2 }>
							<Grid item xs={ 12 } md={ 3 }>
								<Box p={ 1 }>
									<Paper elevation={ 5 } className={ classes.status }>
										<Box pt={ 1 } pb={ 1 } pl={ 2 } pr={ 2 } >
											<Grid container justifyContent="space-between" alignItems="center">
												<Grid item xs={ 6 }>
													<Typography variant="caption">{ t('profile.accountType') }</Typography>
												</Grid>
												<Grid item xs={ 6 }>
													<Typography variant="h6" className={ classes.right }>{ data?.conditions?.group }</Typography>
												</Grid>
											</Grid>
										</Box>
										<TableWidget
											dark={ true }
											data={ Object.entries( conditions ).map( ( [ key, value ] ) => {
												return { "name": value, "value": key === 'newAccount' ? '$' + data?.conditions?.[key]  : data?.conditions?.[key] + '%' } 
											}) }
										/>
									</Paper>
								</Box>
							</Grid>
							<Grid item xs={ 12 } md={ 3 }>
								<Box p={ 2 }>
									<Grid container justifyContent="space-between" alignItems="center">
										<Grid item xs={ 6 }>
											<Typography variant="h6">{ t('account.equity') }</Typography>
										</Grid>
										<Grid item xs={ 6 }>
											<Typography variant="h6" className={ clsx( classes.bold, classes.right ) }>{ data?.summary?.equity }</Typography>
										</Grid>
									</Grid>
								</Box>
								<TableWidget
									data={ Object.entries( summaryLocales ).map( ( [ key, value ] ) => {
										return { "name": value, "value": data?.summary?.[key] } 
									}) }
								/>
							</Grid>
							<Grid item xs={ 12 } md={ 3 }>
								<Box p={ 2 }>
									<Typography variant="h6">{ t('partners.referrals') }</Typography>
								</Box>
								<TableWidget
									data={ Object.entries( referralLocales ).map( ( [ key, value ] ) => {
										return { "name": value, "value": data?.referrals?.[key] } 
									}) }
								/>
							</Grid>
							<Grid item xs={ 12 } md={ 3 }>
								<Box p={ 2 }>
									<Typography variant="h6">{ t('partner.commission') }</Typography>
								</Box>
								<TableWidget
									data={ Object.entries( commissionLocales ).map( ( [ key, value ] ) => {
										return { "name": value, "value": data?.commissions?.[key] } 
									}) }
								/>
							</Grid>
						</Grid>
						<Divider />
						<Box p={ 2 }>
							<Grid container>
								<Grid item xs={ 12 } md={ 6 }>
									<Typography className={ classes.center } variant="h6">Referrals summary</Typography>
									<Box height={ 250 }>
										<PieComponent {...{ rawData: data?.referrals, preparedData: prepareReferrals( referralLocales, data?.referrals, t ) }} />
									</Box>
								</Grid>
								<Grid item xs={ 12 } md={ 6 }>
									<Typography className={ classes.center } variant="h6">Commissions summary</Typography>
									<Box height={ 250 }>
										<PieComponent {...{ rawData: data?.commissions, preparedData: prepareCommissions( commissionLocales, data?.commissions, t ) }} />
									</Box>
								</Grid>
							</Grid>
						</Box>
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
					}
				</React.Fragment>
			}
		</React.Fragment>
    );
}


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
		'@media (max-width: 414px)': {
			minHeight: 0
		},
		padding: theme.spacing ( 3 )
	},
	button: {
		marginTop: theme.spacing ( 3 )
	}
}) );

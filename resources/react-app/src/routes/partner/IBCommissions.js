import React, { useState, useEffect } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import {
	Grid,
	Box,
	Typography,
	Divider,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { TableWidget, SimpleTable, PieComponent, Waiter } from 'components';
import { prepareReferrals } from 'functions';
import { useRequest } from 'hooks';


export default function IBCommissions ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState([]),
		[ commissions, setCommissions ] = useState([]),
		[ waiter, request ] = useRequest ( 'getSummary', false, false, true ),
		[ , allCommissionsRequest ] = useRequest ( 'getSymbolsCommissions', false, false, true ),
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
		columns = {
			'Symbol': t('common.symbol'),
			'CommissonPerLot': t('partner.perLot'),
			'Volume': t('partners.volume'),
			'Commission': t('partner.commission')
		};

	useEffect (
		() => {
			request ()
				.then ( ( { error, response: { result } = {} }) => {
					setData ( result );
				} );
		},
		[ request ]
	);

	useEffect (
		() => {
			allCommissionsRequest ()
				.then ( ( { error, response: { result } = {} }) => {
					setCommissions ( result );
				} );
		},
		[ allCommissionsRequest ]
	);

	return (
		<React.Fragment>
			{ waiter ?
				<Waiter />
				:
				<React.Fragment>
					<Grid container spacing={ 2 }>
						<Grid item xs={ 12 } md={ 3 }>
							<Box p={ 2 }>
								<Typography variant="h6">{ t('account.equity') }</Typography>
								<Typography variant="h6" className={ classes.bold }>{ data.summary?.equity }</Typography>
							</Box>
							<TableWidget
								data={ Object.entries( summaryLocales ).map( ( [ key, value ] ) => {
									return { "name": value, "value": data.summary?.[key] } 
								}) }
							/>
						</Grid>
						<Divider orientation="vertical" flexItem style={{marginRight:"-1px"}} />
						<Grid item xs={ 12 } md={ 3 }>
							<Box p={ 2 }>
								<Typography variant="h6">{ t('partner.commission') }</Typography>
								<Typography variant="h6">&nbsp;</Typography>
							</Box>
							<TableWidget
								data={ Object.entries( referralLocales ).map( ( [ key, value ] ) => {
									return { "name": value, "value": data.referrals?.[key] } 
								}) }
							/>
						</Grid>
						<Divider orientation="vertical" flexItem style={{marginRight:"-1px"}} />
						<Grid item xs={ 12 } md={ 6 }>
							<Box height={ 240 }>
								<PieComponent {...{ rawData: data?.referrals, preparedData: prepareReferrals( referralLocales, data?.referrals, t ) }} />
							</Box>
						</Grid>
					</Grid>
					<Divider />
					<Grid container spacing={ 2 }>
						<Grid item xs={ 12 }>
							<SimpleTable {...{ columns, rows: commissions }} />
						</Grid>
					</Grid>
				</React.Fragment>
			}
		</React.Fragment>
	);
}

const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
}) );
import React, { useMemo } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import { useAutoRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import { Waiter, TableComponent } from 'components';


export default function TradingHistory( { account } ) {

	const classes = useStyles(),
		{ t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					name: "Order",
					label: t( 'account.history.order' ),
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: "Type",
					label: t( 'account.history.command' ),
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: "Symbol",
					label: t( 'account.history.symbol' ),
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: "Volume",
					label: t( 'account.history.volume' ),
					options: {
						filter: true,
						sort: true,
					},
				},
				{
					name: "OpenTime",
					label: t( 'account.history.openTime' ),
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: "OpenPrice",
					label: t( 'account.history.openPrice' ),
					options: {
						filter: true,
						sort: true,
					},
				},
				{
					name: "StopLoss",
					label: t( 'account.history.SL' ),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "TakeProfit",
					label: t( 'account.history.TP' ),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "CloseTime",
					label: t( 'account.history.closeTime' ),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "ClosePrice",
					label: t( 'account.history.closePrice'),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "Commission",
					label: t( 'account.history.commission'),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "Swap",
					label: t( 'account.history.swap'),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "Profit",
					label: t( 'account.history.profit'),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "Comment",
					label: t( 'common.comment'),
					options: {
						filter: false,
						sort: false,
					}
				}
			]),
			[ t ]
		),
		[ { result: data = [] }, waiter ] = useAutoRequest ( 'getTradeHistory', [ account['Id'] ] );

	return (
		<React.Fragment>
			<TableComponent
				title={ t( 'account.history.header' ) }
				data={ data }
				columns={ columns }
				options={ options }
				className={ classes.table }
			/>
			{ waiter &&
				<Waiter />
			}
		</React.Fragment>
	);
}


const options = {
	filterType: 'dropdown',
	selectableRows: 'none',
	elevation: 0
},
useStyles = makeStyles((theme) => ({
	table: {
		paddingTop: theme.spacing(1),
		paddingLeft: theme.spacing(3),
		width: '100%'
	},
	label: {
		lineHeight: 1
	},
}));

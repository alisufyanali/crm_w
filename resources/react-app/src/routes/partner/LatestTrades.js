import React, { useState, useEffect, useMemo } from 'react';
import {
	Grid,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { Waiter, TableComponent } from 'components';
import { useRequest } from 'hooks';
import { format, parseISO } from 'date-fns';



export default function LatestTrades ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState([]),
		[ waiter, request ] = useRequest ( 'getLatestTrades', false, false, true );

	useEffect (
		() => {
			request ()
				.then ( ( { error, response: { result } = {} }) => {
					setData ( result );
				} );
		},
		[ request ]
	);

	const columns = useMemo (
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
				name: "Command",
				label: t( 'account.history.command' ),
				options: {
					filter: false,
					sort: true,
					customBodyRender: (value, tableMeta, updateValue) => (
						value === 0 ? 'BUY' : 'SELL'
					)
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
					customBodyRender: (value, tableMeta, updateValue) => (
						format ( parseISO( value ), 'MM/dd/yy HH:mm' )
					)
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
					customBodyRender: (value, tableMeta, updateValue) => (
						value !== '0001-01-01T00:00:00' ? format ( parseISO( value ), 'MM/dd/yy' ) : null
					)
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
	);



	return (
		<React.Fragment>
			{ waiter ?
				<Waiter />
				:
				<Grid container>
					<Grid item xs={ 12 }>
					<TableComponent
						title={ t( 'partner.latestTrades' ) }
						data={ data }
						columns={ columns }
						options={ options }
						className={ classes.table }
					/>
					</Grid>
				</Grid>
			}
		</React.Fragment>
	);
}

const options = {
	filterType: 'dropdown',
	selectableRows: 'none',
	elevation: 0
};


const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
	maxHeight: {
		maxHeight: 'calc(100vh - 305px)',
		overflow: 'scroll'
	}
}) );

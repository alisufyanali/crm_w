import React, { useState, useEffect, useMemo } from 'react';
import {
	TextField,
	Grid,
	Typography,
	Box,
	MenuItem
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { Waiter, TableComponent } from 'components';
import { useRequest } from 'hooks';
import { format, parseISO } from 'date-fns';



export default function OpenClosed ( { closed, accounts, login, setLogin} )
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState([]),
		[ waiter, request ] = useRequest ( 'getTradeHistory', false, false, true );

	useEffect (
		() => {
			login && request ( login )
				.then ( ( { error, response: { result } = {} }) => {
					if(closed) {
						result = result.filter( ( ( order ) => order.CloseTime !== '0001-01-01 00:00:00' ));
					} else {
						result = result.filter( ( ( order ) => order.CloseTime === '0001-01-01 00:00:00' ));
					}
					setData ( result );
				} );
		},
		[ request, login, closed ]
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
						value !== '0001-01-01 00:00:00'  ? format ( parseISO( value ), 'MM/dd/yy HH:mm' ) : null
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
				<React.Fragment>
					<Grid container>
						<Box p={ 2 } className={ classes.minWidth }>
							<TextField
								label={ t ( 'common.account' ) }
								id="login"
								select
								fullWidth
								defaultValue={ login }
								variant="outlined"
								size="small"
								onChange={ e => setLogin( e.target.value ) }
							>
								{ accounts.map ( ( account ) =>
									<MenuItem
										key={ account.Id }
										value={ account.Id }
									>
										{ account.Id + ': ' + account.Name }
									</MenuItem>
								) }
							</TextField>
						</Box>
					</Grid>
					{ login ?
						<Grid container>
							<Grid item xs={ 12 }>
								<TableComponent
									title={ closed ? t( 'partner.closedTrades' ) : t( 'partner.openTrades' ) }
									data={ data }
									columns={ columns }
									options={ options }
									className={ classes.table }
								/>
							</Grid>
						</Grid>
						:
						<Grid container justifyContent="center" alignItems="center" className={ classes.maxHeight }>
							<Box>
								<Typography variant="h6">{ t('partner.noAccount') }</Typography>
							</Box>
						</Grid>
					}
				</React.Fragment>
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
		minHeight: 'calc(100vh - 500px)',
		overflow: 'scroll'
	},
	minWidth: {
		minWidth: '180px'
	}
}) );

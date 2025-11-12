import React, { useState, useEffect, useMemo } from 'react';
import { TableComponent } from 'components';
import { Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import theme from 'theme';


export default function Refill( { account } ) {

	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getAccountDeposits' ),
		columns = useMemo (
			() => ([
				{
					name: "Order",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.id' ) }</Typography>,
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: "OpenTime",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.date' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: "Profit",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.amount' ) }</Typography>,
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: "Symbol",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.currency' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
					}
				},
			]
		),
		[ t ]
	);

	useEffect (
		() => {
			request ( account.Id )
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
				} );
		},
		[ request, account ]
	);


	return (
		<React.Fragment>
			{ !waiter &&
				<TableComponent
					title={ t( 'account.refills' ) }
					data={ data }
					columns={ columns }
					options={ options }
					className={ classes.table }
				/>
			}
		</React.Fragment>
	);
}

const options = {
	filterType: 'dropdown',
	selectableRows: 'none',
	elevation: 0
};

const useStyles = makeStyles((theme) => ({
	table: {
		paddingTop: theme.spacing(1),
		paddingLeft: theme.spacing(3),
		width: '100%'
	},
}));

import React, { useState, useEffect, useMemo } from 'react';
import { TableComponent, Waiter } from 'components';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';


export default function AccountDeposits( { account } ) {

	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getAccountDeposits' );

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
					name: "Profit",
					label: t( 'common.amount' ),
					options: {
						filter: true,
						sort: true,
					},
				},
				{
					name: "CloseTime",
					label: t( 'common.time' ),
					options: {
						filter: false,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { value && format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ) } </React.Fragment>
						)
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


	useEffect (
		() => {
			request ( account.Id )
				.then ( ( { error, response } = {} ) => {
					response && setData ( response?.result );
				} );
		},
		[ request, account ]
	);


	return (
		<React.Fragment>
			<TableComponent
				title={ t( 'menu.deposits' ) }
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
};

const useStyles = makeStyles((theme) => ({
	table: {
		paddingTop: theme.spacing(1),
		paddingLeft: theme.spacing(3),
		width: '100%'
	},
}));

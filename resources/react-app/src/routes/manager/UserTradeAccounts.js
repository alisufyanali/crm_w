import React, { useState, useEffect } from 'react';
import { TableComponent, Waiter } from 'components';
import { useRequest } from 'hooks';
import { format, parseISO } from 'date-fns';


export default function UserTradeAccounts ( { user } )
{
	const [ data, setData ] = useState([]),
	[ waiter, request ] = useRequest ( 'getUserAccounts' ),
	columns = [
		{
			name:'Id',
			label:'Account ID',
			options: {
				filter: false,
				sort: true,
			}
		},
		{
			name:'Leverage',
			label:'Leverage',
			options: {
				filter: false,
				sort: false,
				customBodyRender: ({ name }, tableMeta, updateValue) => (
					'1:' + name
				)
			}

		},
		{
			name:'Balance',
			label:'Balance',
			options: {
				filter: true,
				sort: true,
			}
		},
		{
			name:'Credit',
			label:'Credit',
			options: {
				filter: true,
				sort: true,
			}
		},
		{
			name:'Equity',
			label:'Equity',
			options: {
				filter: true,
				sort: true,
			}
		},
		{
			name:'Margin',
			label:'Margin',
			options: {
				filter: false,
				sort: false,
			}
		},
		{
			name:'FreeMargin',
			label:'FreeMargin',
			options: {
				filter: false,
				sort: false,
			}
		},
		{
			name:'LastLoginTime',
			label:'Last Login Time',
			options: {
				filter: false,
				sort: false,
				customBodyRender: (value, tableMeta, updateValue) => (
					<React.Fragment>{ value && format( parseISO( value ), 'dd/MM/yyyy HH:mm' ) }</React.Fragment>
				)
			}
		}
	],
	options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	},
	header = 'Accounts';

	useEffect (
		() => {
			request ( user.id )
				.then ( ( { error, response } = {} ) => {
					!!response && setData( response.result );
				} )

		},
		[ request, user.id ]
	);

	/*const data  = useMemo(
		() => [ tableData ],
		[ tableData ]
	);*/

	return (
		<React.Fragment>
			{ !waiter ?
				<TableComponent {...{ columns, data, options, header } } />
			:
				<Waiter />
			}
		</React.Fragment>
	)
}

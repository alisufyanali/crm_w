import React, { useState, useEffect } from 'react';
import { TableComponent, Waiter } from 'components';
import { useRequest } from 'hooks';

const columns = [
		{
			name: 'Order',
			label: 'ID',
			options: {
				filter: false,
				sort: true
			}
		},
		{
			name: 'Login',
			label: 'Account',
			options: {
				filter: true,
				sort: true
			}
		},
		{
			name: 'CloseTime',
			label: 'Date and Time',
			options: {
				filter: true,
				sort: true
			}
		},
		{
			name: 'Profit',
			label: 'Amount',
			options: {
				filter: true,
				sort: true
			}
		},
		{
			name: 'Comment',
			label: 'Comment',
			options: {
				filter: false,
				sort: false
			}
		}
	],
	options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	},
	header = 'Deposits';


export default function UserDeposits ({ user })
{
	const [ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getUserDeposits' );

	useEffect (
		() => {
			request ( [ user.id ] )
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
				} );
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
			<React.Fragment>
				<TableComponent {...{ columns, data, options, header } } />
			</React.Fragment>
			:
			<Waiter />
		}
	</React.Fragment>
	)
}

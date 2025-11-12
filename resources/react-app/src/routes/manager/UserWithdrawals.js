import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { TableComponent, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { IconButton } from '@mui/material';
import { MoreVert } from '@mui/icons-material';
import { format, parseISO } from 'date-fns';
import { useRequest } from 'hooks';
import { useDispatch } from 'react-redux';
import actions from 'actions';

const options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	},
	header = 'Withdrawals';

export default function UserWithdrawals ({ user })
{
	const [ data, setData ] = useState ( [] ),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'getAccountWithdrawals' ),
		dispatch = useDispatch(),
		onClick = useCallback (
			( { id, status } ) => dispatch (
					actions.openModal (
						'editWithdrawal',
						{ details: data.find( ( withdrawal ) => withdrawal?.id === id ), status, data, setData }
					)
				),
			[ data, dispatch ]
		);

	const columns = useMemo (
			() => ([
				{
					name: 'amount',
					label: t( 'common.amount' ),
					options: {
						filter: false,
						sort: true
					}
				},
				{
					name: 'account',
					label: t( 'common.account' ),
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { value.account } </React.Fragment>
						)
					}
				},
				{
					name: 'comment',
					label: t( 'common.comment' ),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: 'status',
					label: t( 'common.status' ),
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: 'created_at',
					label: t( 'common.dateCreated' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { value && format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name: 'rejected_at',
					label: t( 'withdrawals.rejectedAt' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { value && format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name: 'processed_at',
					label: t( 'withdrawals.processedAt' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { value && format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name:'id',
					label: t( 'common.controls' ),
					options: {
						filter: false,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
								<IconButton
                                    onClick={ () => onClick( { id: value } ) }
                                    size="large">
									<MoreVert />
								</IconButton>
						)
					}
				}
			]),
			[ t, onClick ]
		);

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

	return ( !waiter ?
		<React.Fragment>
			<TableComponent {...{ columns, data, options, header } } />
		</React.Fragment>
		:
		<Waiter />
	)
}

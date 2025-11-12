import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { TableComponent, Waiter } from 'components';
import { Typography, IconButton } from '@mui/material';
import { Clear } from '@mui/icons-material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useRequest } from 'hooks';
import actions from 'actions';
import theme from 'theme';
import { format, parseISO } from 'date-fns';


export default function Withdrawal( { account } ) {

	const classes = useStyles(),
		dispatch = useDispatch(),
		[ kickOff, setKickoff ] = useState ( 0 ),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getAccountWithdrawals' ),
		openDeleteModal = useCallback (
			id => dispatch (
				actions.openModal (
					'delete',
					{
						id,
						resource: 'withdrawal',
						refresh: () => setKickoff ( n => n + 1 )
					}
				)
			),
			[ dispatch ]
		);

	const columns = useMemo (
			() => ([
				{
					name: "id",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.id' ) }</Typography>,
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: "updated_at",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.date' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							format ( parseISO( value ), 'dd/MM/yyyy' )
						)
					}
				},
				{
					name: "amount",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.amount' ) }</Typography>,
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: "wallet",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'withdrawalPreferences.wallet' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							value.name
						)
					},
				},
				{
					name: "status",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.status' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
					},
				},
				{
					name: "comment",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.comment' ) }</Typography>,
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name:'id',
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.actions' ) }</Typography>,
					options: {
						filter: false,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							tableMeta.tableData[ tableMeta.rowIndex ][4] === 'Pending' ?
								<IconButton
                                    onClick={ () => openDeleteModal( value ) }
								>
									<Clear 
										color="warning"
										fontSize="small"
									/>
								</IconButton>
								:
							null
						)
					}
				}

			]),
			[ t, openDeleteModal ]
		);


	useEffect (
		() => {
			request ( account.Id )
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
				} );
		},
		[ request, account, kickOff ]
	);


	return (
		<React.Fragment>
			<TableComponent
				title={ t( 'account.withdrawals' ) }
				data={data}
				columns={columns}
				options={options}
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
}));

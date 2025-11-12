import React, { useState, useEffect, useMemo } from 'react';
import { Container, Grid, Paper } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { TableComponent, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import { format, parseISO } from 'date-fns';

const options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	},
	server = 1;


export default function ManagerUserTransfers ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getTransfers' ),
		columns = useMemo (
			() => ([
				{
					name: 'created_at',
					label: t( 'common.time' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { format( parseISO( value ), 'mm/dd/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name: 'amount',
					label: t( 'common.amount' ),
					options: {
						filter: false,
						sort: true
					}
				},
				{
					name: 'sender_currency',
					label: t( 'transfers.senderCurrency' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							value.code
						)
					}
				},
				{
					name: 'receiver_currency',
					label: t( 'transfers.receiverCurrency' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							value.code
						)
					}
				},
				{
					name: 'sender_id',
					label: t( 'transfers.receiverAccount' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'receiver_id',
					label: t( 'transfers.senderAccount' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'comment',
					label:  t( 'common.comment' ),
					options: {
						filter: true,
						sort: false
					}
				}
			]),
			[ t ]
		),
		header = t( 'menu.transfers' );

	useEffect (
		() => {
			request ( [ server ] )
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
				} );
		},
		[ request ]
	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 3 }>
				<Grid item xs={ 12 }>
					<Paper className={ classes.paper }>
						<TableComponent {...{ columns, data, options, header } } />
						{ waiter &&
							<Waiter />
						}
					</Paper>
				</Grid>
			</Grid>
		</Container>
	)
}


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0,
	},
}) );

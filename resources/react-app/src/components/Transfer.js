import React, { useState, useEffect, useMemo } from 'react';
import { TableComponent, Waiter } from 'components';
import { Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import theme from 'theme';


export default function Transfer( { account } ) {

	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getAccountTransfers' );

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
					name: "created",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.date' ) }</Typography>,
					options: {
						filter: false,
						sort: false,
					}
				},
				{
					name: "sender_id",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'account.transfers.sender' ) } { t( 'common.account' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: "receiver_id",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'account.transfers.receiver' ) }  { t( 'common.account' ) }</Typography>,
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: "amount",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.amount' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: "comment",
					label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.comment' ) }</Typography>,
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
					response && setData ( response.result );
				} );
		},
		[ request, account ]
	);


	return (
		<React.Fragment>
			<TableComponent
				title={ t( 'account.transfers.header' ) }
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

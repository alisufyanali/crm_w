import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Container, Grid, Paper, Typography, IconButton, Button } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { MoreVert } from '@mui/icons-material';
import { TableComponent, Waiter } from 'components';
import { useRequest } from 'hooks';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import actions from 'actions';
import { format, parseISO } from 'date-fns';
import { styled } from '@mui/material/styles';

const options = {
	filterType: 'dropdown',
	selectableRows: 'none',
	elevation: 0,
	responsive: 'simple'
},
TextButton = styled(Button)(({ theme }) => ({
	textTransform: 'none',
	fontWeight: 400
  }));


export default function ManagerWithdrawals ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'withdrawals' ),
		dispatch = useDispatch(),
		onClick = useCallback (
			( { id, status } ) => dispatch (
					actions.openModal (
						'editWithdrawal',
						{ details: data.find( ( withdrawal ) => withdrawal?.id === id ), status, data, setData }
					)
				),
			[ data, dispatch ]
		),
		columns = useMemo (
			() => ([
				{
					name:'created_at',
					label: t('withdrawals.requested'),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { format( parseISO(value), 'dd/MM/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name: 'wallet',
					label: t( 'withdrawalPreferences.wallet' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<Typography variant="body2"> { value?.name } </Typography>
						)
					}
				},
				{
					name:'amount',
					label: t( 'common.amount' ),
					options: {
						filter: false,
						sort: true,
					}
				},
				{
					name: 'user',
					label: t( 'common.user' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							value !== null && <TextButton size="small" variant="text" href={ '/user/' + value?.id }> { value?.firstname + ' ' + value?.lastname } </TextButton>
						)
					}
				},
				{
					name: 'account',
					label: t( 'common.account' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							<Typography variant="body2"> { value?.account } </Typography>
						)
					}
				},
				{
					name:'processed_at',
					label: t( 'withdrawals.processedAt' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { value && format( parseISO(value), 'dd/MM/yyyy HH:mm:ss') } </React.Fragment>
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
							<React.Fragment> { value && format( parseISO(value), 'dd/MM/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name:'confirmed_amount',
					label: t( 'withdrawals.confirmedAmount' ),
					options: {
						filter: false,
						sort: true,
					}
				}, {
					name: "wallet",
					label: 'PIX First Name',
					options: {
						filter: !1,
						sort: !0,
						customBodyRender: (value, tableMeta, updateValue) => (
							<Typography variant="body2"> { value?.holder_first_name } </Typography>
						)
					}
				}, {
					name: "wallet",
					label: 'PIX Last Name',
					options: {
						filter: !1,
						sort: !0,
						customBodyRender: (value, tableMeta, updateValue) => (
							<Typography variant="body2"> { value?.holder_last_name } </Typography>
						)
					}
				}, {
					name: "wallet",
					label: 'CPF/ CNPJ',
					options: {
						filter: !1,
						sort: !0,
						customBodyRender: (value, tableMeta, updateValue) => (
							<Typography variant="body2"> { value?.cpf_cnpg } </Typography>
						)
					}
				}, {
					name: "wallet",
					label: 'PIX Key',
					options: {
						filter: !1,
						sort: !0,
						customBodyRender: (value, tableMeta, updateValue) => (
							<Typography variant="body2"> { value?.pix_key } </Typography>
						)
					}
				},
				{
					name: 'comment',
					label: t( 'common.comment' ),
					options: {
						filter: true,
						sort: true,
					}
				},
				{
					name: 'status',
					label: t( 'common.status' ),
					options: {
						filter: true,
						sort: true,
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
		),
	header = 'Withdrawal requests';

	useEffect (
		() => {
			request ()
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
	toupper: {
		textTransform: 'capitalize'
	}
}) );
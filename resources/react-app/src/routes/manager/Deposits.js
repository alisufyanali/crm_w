import React, { useEffect, useState } from 'react';
import { Container, Grid, Paper, TextField, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { DesktopDatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { TableComponent, Waiter } from 'components';
import { useRequest, useFormOptions } from 'hooks';
import { useTranslation } from 'react-i18next';
import { formatISO, subMonths } from 'date-fns';


export default function ManagerDeposits ()
{
	const classes = useStyles(),
	{ t } = useTranslation(),
	[ data, setData ] = useState ( [] ),
	[ waiter, request ] = useRequest ( 'getDeposits' ),
	[{ servers }] = useFormOptions(),
	[ server, setServer ] = useState( false ),
	[ dateFrom, setDateFrom ] = useState( subMonths( new Date(), 1 ) ),
	[ dateTo, setDateTo ] = useState( new Date() ),
	columns = [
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
	header = 'Deposit transactions';

	useEffect (
		() => {
			request ( server, formatISO(dateFrom, { representation: 'date' }), formatISO(dateTo, { representation: 'date' }) )
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
				} );

			setServer(servers[0]?.props.value);
		},
		[ request, server, dateFrom, dateTo, servers ]
	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 3 }>
				<Grid item xs={ 12 }>
					<LocalizationProvider dateAdapter={AdapterDateFns}>
						<Grid container justifyContent='space-between' className={ classes.marginBottom }>
							<Grid item xs={3}>
								<TextField
									id="server"
									value={ server }
									fullWidth
									label={ t('common.server') }
									variant="outlined"
									onChange={ (e) => setServer(e.target.value) }
									select
								>
									{ servers }
								</TextField>
							</Grid>
							<Grid item xs={ 7 }> 
								<Grid container justifyContent='space-between'>
									<Grid item xs={ 6 } container justifyContent='end' alignItems='center'>
										<Typography className={ classes.title } color="primary" variant="h6">
											{ t( 'transferModal.from' ) }
										</Typography>
										<DesktopDatePicker
											inputFormat={ 'dd-MM-yyyy' }
											mask="__-__-____"
											value={ dateFrom }
											onChange={ setDateFrom }
										/>
									</Grid>
									<Grid item xs={ 6 } container justifyContent='end' alignItems='center'>
										<Typography className={ classes.title } color="primary" variant="h6">
											{ t( 'transferModal.to' ) }
										</Typography>
										<DesktopDatePicker
											inputFormat={ 'dd-MM-yyyy' }
											mask="__-__-____"
											value={ dateTo }
											onChange={ setDateTo }
										/>
									</Grid>
								</Grid>
							</Grid>
						</Grid>
					</LocalizationProvider>
					<Paper className={ classes.paper }>
					{ !waiter ?
						<TableComponent {...{ columns, data, options, header } } />
						:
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
	},
	marginBottom: {
		marginBottom: theme.spacing( 1 )
	},
	title: {
		marginRight: theme.spacing( 2 )
	}
}) );

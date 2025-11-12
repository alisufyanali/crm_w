import React, { useMemo, useState, useEffect } from 'react';
import { Autocomplete, Container, Grid, Paper, Typography, Divider, TextField, MenuItem } from '@mui/material';
import { Questions, Tickets, Ticket } from 'components';
import { useTheme } from '@mui/material/styles';
import makeStyles from '@mui/styles/makeStyles';
import { useNotistackClose } from 'hooks';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import { useSelector } from 'react-redux';
import clsx from 'clsx';


export default function Support ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		theme = useTheme(),
		[ users, setUsers ] = useState([]),
		[ newUser, setNewUser ] = useState('All'),
		[ newStatus, setNewStatus ] = useState( 'All' ),
		[ newDepartment, setNewDepartment ] = useState( 'All' ),
		[ kickOff, setKickoff ] = useState ( 0 ),
		{ user: authorized } = useSelector ( ({ user }) => ({ user }) ),
		{ permissions = {} } = authorized || {},
		role = permissions.support === 2 ? true : false,
		[ , request ] = useRequest ( 'users' ),
		statusColor = useMemo (
			() => ({
				'Open': theme.palette.primary.main,
				'Solved': theme.palette.secondary.main,
				'Pending': theme.colors.red
			}),
			[ theme ]
		),
		statuses = useMemo (
			() => (
			{
				All: t( 'table.all' ),
				Open: t( 'status.open' ),
				Pending: t( 'status.pending' ),
				Solved: t( 'status.solved' ),
			}),
			[ t ]
		),
		departments = useMemo (
			() => (
			{
				All: t( 'table.all' ),
				Support: t( 'ticket.department.support' ),
				Accounts: t( 'ticket.department.accounts' ),
				Accounting: t( 'ticket.department.accounting' ),
				Technical: t( 'ticket.department.technical' ),
			}),
			[ t ]
		);
	useNotistackClose ( 'getTickets', 'getTicket' );

	useEffect( () => {
		if( role ) {
			request().then( ( { error, response } ) => !error && setUsers(response?.result?.map( ( { id, name } ) => ({ id, name }) ) || []) )
		}
	}, [ request, role ] )

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 2 } columnSpacing={ 2 }>
				<Grid item sm={ 12 }>
					<Paper className={ classes.paper }>
						<div className={ classes.flex }>
							<Typography variant="h6" color="primary" className={ clsx ( classes.title, classes.padding ) }>
								{ t( 'support.header' ) }
							</Typography>
							{ !role ?
								<Typography variant="h6" color="primary" className={ clsx ( classes.title, classes.padding ) }>
									{ t( 'support.faq' ) }
								</Typography>
								:
								<div className={ clsx ( [ classes.flex, classes.padding, classes.header ] ) }>
									<Typography variant="h6" color="primary" className={ classes.title }>
										{ t( 'support.filters' ) }
									</Typography>
									<div className={ classes.divider } />
									<Autocomplete
										disablePortal
										options={ users }
										onChange={(_, data) => {
											setNewUser( data?.id );
										 }}
										isOptionEqualToValue={ (option, value) => option.id === value.id }
										getOptionLabel={ ( option ) => option.name ?? users.filter( option => option.id === newUser )[0]?.name }
										sx={{ width: 300 }}
										renderInput={(params) =>
											<TextField
												{...params}
												fullWidth
												size="small"
												variant="outlined"
												name="user"
												label={ t('common.user') }
											/>
										}
									/>
									<div className={ classes.divider } />
									<TextField
										select
										fullWidth
										size="small"
										variant="outlined"
										name="department"
										className={ classes.filter }
										label={ t('ticket.department.header') }
										value={ newDepartment }
										onChange={ (e) => setNewDepartment(e.target.value) }
									>
										{ Object.entries( departments ).map( (value) => (
											<MenuItem key={ value[0] } value={ value[0] }>
												{ value[1] }
											</MenuItem>
										)) }
									</TextField>
									<div className={ classes.divider } />
									<TextField
										select
										fullWidth
										size="small"
										variant="outlined"
										name="status"
										className={ classes.filter }
										label={ t( 'common.status' ) }
										value={ newStatus }
										onChange={ (e) => setNewStatus(e.target.value) }
									>
										{ Object.entries( statuses ).map( (value) => (
											<MenuItem key={ value[0] } value={ value[0] }>
												{ value[1] }
											</MenuItem>
										)) }
									</TextField>
								</div>
							}
						</div>
						<Divider />
						<Grid container>
							<Grid item xs={ 12 } md={ 3 } className={ classes.accountList }>
								<Tickets {...{ statusColor, newUser, newStatus, newDepartment, kickOff }} />
							</Grid>
							<Grid item className={ classes.ticket } xs={ 12 } md={ role ? 9 : 7 }>
								<Ticket {...{ statusColor, setKickoff }} />
							</Grid>
							{ !role &&
								<Grid item xs={ 12 } md={ 2 } className={ classes.faq }>
									<Questions />
								</Grid>
							}
						</Grid>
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
		paddingRight: 0
	},
	flex: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center'
	},
	padding: {
		padding: theme.spacing ( 2 )
	},
	paper: {
		minHeight: 'calc(100vh - 330px)',
		'@media (max-width: 414px)': {
			minHeight: 0
		}
	},
	faq: {
		borderLeft: `1px solid ${ theme.colors.border }`,
		minHeight: 440,
		'@media (max-width: 414px)': {
			minHeight: 0
		}
	},
	accountList: {
		borderRight: `1px solid ${ theme.colors.border }`,
		position: 'relative'
	},
	title: {
		fontWeight: 300
	},
	ticket: {
		position: 'relative'
	},
	header: {
		width: '50vw'
	},
	divider: {
		width: theme.spacing ( 2 )
	},
	filter: {
		maxWidth: 140
	}
}) );

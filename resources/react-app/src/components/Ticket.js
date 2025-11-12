import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Button, Grid, Box, Typography, Divider, TextField, IconButton, MenuItem } from '@mui/material';
import { Formik, Form } from 'formik';
import { UploadBox2, Messages, Waiter, DownloadButton } from 'components';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import { Delete, InsertDriveFile } from '@mui/icons-material';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';
import actions from 'actions';
import clsx from 'clsx';

const initialValues = { comment: '' },
	validate = ({ comment }) => comment ? {} : { comment: 'Required' },
	defaultArr = [];


export default React.memo ( Ticket );

function Ticket ({ statusColor, setKickoff })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		{ ticket, waiter } = useSelector ( st => st.ticket, shallowEqual ),
		{ id, subject, status, department, created_at, messages: ticketMessages = defaultArr, uploads } = ticket || {},
		{ commentWaiter, messages, sendComment } = useMessages ( id, ticketMessages ),
		[ newStatus, setNewStatus ] = useState( 'Open' ),
		[ newDepartment, setNewDepartment ] = useState( 'Support' ),
		{ user: authorized } = useSelector ( ({ user }) => ({ user }) ),
		{ permissions = {} } = authorized || {};
		const role = permissions.support > 1 ? 'manager' : 'trader',
		[ , request ] = useRequest ( 'updateTicket', false, false, true ),
		openDeleteModal = useCallback (
			id => dispatch (
				actions.openModal (
					'delete',
					{
						id,
						resource: 'upload',
						refresh: () => setKickoff ( n => n + 1 )
					}
				)
			),
			[ dispatch, setKickoff ]
		),
		openImageModal = useCallback (
			upload => dispatch (
				actions.openModal (
					'image',
					{
						upload,
						refresh: () => setKickoff ( n => n + 1 )
					}
				)
			),
			[ dispatch, setKickoff ]
		);

		useEffect (
		() => {
				!!status && setNewStatus( status );
			},
			[ status ]
		);

		useEffect (
			() => {
					!!department && setNewDepartment( department );
				},
				[ department ]
			);

		const handleStatusChange = function (e) {
			setNewStatus ( e.target.value );
			request({ id, status: e.target.value }).then( () => setKickoff ( n => n + 1 ));
		}

		const handleDepartmentChange = function (e) {
			setNewDepartment ( e.target.value );
			request({ id, department: e.target.value }).then( () => setKickoff ( n => n + 1 ));
		}

		const statuses = useMemo (
			() => (
			{
				Open: t( 'status.open' ),
				Pending: t( 'status.pending' ),
				Solved: t( 'status.solved' ),
			}),
			[ t ]
		),
		departments = useMemo (
			() => (
			{
				Support: t( 'ticket.department.support' ),
				Accounts: t( 'ticket.department.accounts' ),
				Accounting: t( 'ticket.department.accounting' ),
				Technical: t( 'ticket.department.technical' ),
			}),
			[ t ]
		);


	return (
		<React.Fragment>
			{ !!ticket &&
				<React.Fragment>
					<Box className={ clsx( [ classes.padding, classes.flex ] ) }>
						<div>
							<Typography variant="subtitle1">ID: { id }</Typography>
							<Typography variant="h6">{ t('common.subject') }: { subject }</Typography>
						</div>
						<div className={ classes.flexEnd }>
							{ role === 'manager' ? 
								<div className={ classes.header }>
									<TextField
										select
										fullWidth
										size="small"
										variant="outlined"
										name="department"
										label={ t('ticket.department.header') }
										value={ newDepartment }
										onChange={ handleDepartmentChange }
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
										label={ t( 'common.status' ) }
										value={ newStatus }
										onChange={ handleStatusChange }
									>
										{ Object.entries( statuses ).map( (value) => (
											<MenuItem key={ value[0] } value={ value[0] }>
												{ value[1] }
											</MenuItem>
										)) }
									</TextField>
								</div>
								:
								<Typography style={{ color: statusColor[ status ] }} variant="body2">{ t('common.status') }: { statuses[ status ] }</Typography>
							}
							{ role === 'manager' ? <div className={ classes.marginBottom } /> : <Typography variant="body2">{ t('ticket.department.header') }: { departments[ department ] }</Typography> }
							<Typography variant="body2">{ t('common.dateCreated') }: { format ( parseISO( created_at ), 'MM/dd/yy' ) }</Typography>
						</div>
					</Box>
					<Divider />
					<Grid container>
						<Grid item xs={ 12 } md={ 8 } className={ classes.chat }>
							<Messages {...{ messages }} />
						</Grid>
						<Grid item className={ clsx ( classes.container, classes.uploadBox ) } xs={ 12 } md={ 4 }>
							<div className={ clsx ( classes.container, waiter ? classes.waiter : classes.row ) }>
							{ !waiter ?
								( uploads || [] ).map ( upload => {
								let	extension = upload.url.split('.').at(-1);
								return	<div key={ upload.id } className={ classes.bottomBorder }>
											<div className={ classes.upload }>
												<div className={ classes.data }>
													<Button onClick={ () => openImageModal( upload ) } className={ classes.imageButton }>
														{ ['png', 'jpg', 'jpeg'].includes( extension ) ?
															<img className={ classes.image } alt={ upload.name } src={ upload.url } />
															:
															<React.Fragment>
																<InsertDriveFile size="large" />
																<Typography variant="h6">{ extension.toUpperCase() }</Typography>
															</React.Fragment>
														}
													</Button>
												</div>
												<div>
													<Typography variant="body2">{ upload.name }</Typography>
													<Typography variant="body2">{ t('common.date') }: { format ( parseISO(upload.created_at), 'MM/dd/yy' ) }</Typography>
												</div>
											</div>
											<div className={ classes.controls }>
												<DownloadButton
													icon
													size="small"
													url={ upload.src }
													name={ upload.name }
												/>
												<IconButton size="small" onClick={ () => openDeleteModal(upload.id) }>
													<Delete />
												</IconButton>
											</div>
										</div>
									}
								)
								:
								<Waiter />
							}
							</div>
						</Grid>
					</Grid>
					<Divider />
					<Box className={ classes.padding }>
						<Grid container>
							<Grid item className={ classes.container } xs={ 12 } md={ 8 }>
								<Formik onSubmit={ sendComment } {...{ initialValues, validate }}>
									{ ({ values, errors, handleChange, handleBlur, handleSubmit }) =>
										<Form className={ classes.form }>
											<TextField
												className={ classes.comment }
												id="comment"
												label={ t('common.message') }
												multiline
												rows={ 4 }
												variant="outlined"
												value={ values.comment }
												onChange={ handleChange }
												onBlur={ handleBlur }
												error={ !!errors.comment }
												helperText={ errors.comment }
											/>
											<div>
												<CustomButton variant="contained" color="primary" onClick={ handleSubmit }>
													{ t('ticket.action') }
												</CustomButton>
											</div>
										</Form>
									}
								</Formik>
							</Grid>
							<Grid item className={ classes.padding } xs={ 12 } md={ 4 }>
								<UploadBox2 {...{ ticket_id: id }} />
							</Grid>
						</Grid>
					</Box>
				</React.Fragment>
			}
			{ ( waiter || commentWaiter ) &&
				<Waiter />
			}
		</React.Fragment>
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
	flexEnd: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'flex-end'
	},
	chat:  {
		width: '100%',
		display: 'flex',
		flexDirection: 'column',
		height: 'calc(100vh - 510px)',
		overflowY: 'auto',
		'@media (max-width: 414px)': {
			height: 'auto'
		}
	},
	uploadBox: {
		height: 'calc(100vh - 510px)',
		overflowY: 'auto',
		borderLeftWidth: 1,
		borderLeftStyle: 'solid',
		borderLeftColor: theme.colors.border
	},
	padding: {
		padding: theme.spacing ( 2 )
	},
	waiter: {
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		height: 'calc(100vh - 417px)'
	},
	form: {
		display: 'flex',
		flexDirection: 'column'
	},
	comment: {
		marginTop: theme.spacing ( 2 ),
		marginBottom: theme.spacing ( 2 )
	},
	upload: {
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'space-between'
	},
	bottomBorder: {
		display: 'flex',
		justifyContent: 'space-between',
		width: '100%',
		padding: theme.spacing ( 2 ),
		borderBottomWidth: 1,
		borderBottomStyle: 'solid',
		borderBottomColor: theme.colors.border,
	},
	data: {
		display: 'flex',
		justifyContent: 'flex-start',
		alignItems: 'flex-start'
	},
	row: {
		display: 'flex',
		width: '100%',
		height: '100%',
		alignItems: 'flex-start'
	},
	header: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		minWidth: 250,
	},
	divider: {
		width: theme.spacing( 2 )
	},
	marginBottom: {
		marginBottom: theme.spacing ( 1 )
	},
	imageButton: {
		marginRight: theme.spacing ( 1 ),
	},
	image: {
		width: '100%',
		maxHeight: 100,
		overflow: 'hidden',
	},
	bigImage: {
		minHeight: 300,
	},
	controls: {
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'space-between',
	}
}) );

const CustomButton = withStyles ( theme => ({
	root: {
		color: theme.colors.white,
		borderColor: theme.colors.white,
		textTransform: 'none'
	}
}) )( Button );

function useMessages ( ticket_id, ticketMessages )
{
	const [ messages, setMessages ] = useState ( ticketMessages ),
		onSuccess = useCallback (
			({ result }) => {
				setMessages ( messages => [ ...messages, result ] );
			},
			[]
		),
		[ commentWaiter, commentRequest ] = useRequest ( 'sendTicketComment', onSuccess, false, 'sendTicketComment' ),
		sendComment = useCallback (
			( { comment }, { resetForm } ) => {
				if ( ticket_id === false ) return;

				commentRequest ( ticket_id, comment ).then ( resetForm );
			},
			[ ticket_id, commentRequest ]
		);

	useEffect (
		() => setMessages ( ticketMessages ),
		[ ticketMessages ]
	);

	return { commentWaiter, messages, sendComment };
}

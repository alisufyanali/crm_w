import React, { useCallback, useEffect, useMemo } from 'react';
import {
	Chip,
	Typography,
	Divider,
	List,
	ListItemButton,
	ListItemText,
	ListItemIcon,
	ListItemSecondaryAction
} from '@mui/material';
import DoneIcon from '@mui/icons-material/Done';
import { Waiter } from 'components';
import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import actions from 'actions';


export default React.memo ( Tickets );

function Tickets ({ statusColor, newUser, newStatus, newDepartment, kickOff, setKickOff })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		{ waiter, tickets } = useSelector ( st => st.tickets, shallowEqual ),
		user = useSelector ( st => st.user, shallowEqual ),
		ticketRequest = useCallback (
			ticket_id => {
				dispatch ( actions.ticketRequest ( ticket_id ) );

				if(user?.unread_tickets !== null && user?.unread_tickets !== 0 ) {
					dispatch ( actions.mergeUser ({ unread_tickets:  user?.unread_tickets - 1 ?? 0 }) );
				}
			},
			[ dispatch, user ]
		),
		ticketStatus = useMemo (
			() => (
			{
				Open: t( 'status.open' ),
				Pending: t( 'status.pending' ),
				Solved: t( 'status.solved' ),
			}),
			[ t ]
		);

	useEffect (
		() => {
			dispatch ( actions.ticketsRequest( { user_id: newUser, status: newStatus, department: newDepartment } ) );
		},
		[ newUser, newStatus, newDepartment, dispatch, kickOff ]
	);

	return (
		<React.Fragment>
			<React.Fragment>
				{ tickets.length > 0 &&
					<List component="nav" className={ classes.list }>
						{ tickets.map ( ticket => !ticket ? null :
							<ListItemButton
								key={ ticket.id }
								onClick={ () => ticketRequest ( ticket.id ) }
								divider
								className={ user.permissions.support < 2 ?
									ticket.read_at === null ? classes.unread : null
									:
									ticket.admin_read_at === null ? classes.unread : null }
							>
								<ListItemIcon>
									<div className={ classes.flex }>
										<Typography variant="subtitle1">#{ ticket.id }</Typography>
									</div>
								</ListItemIcon>
								<ListItemText
									disableTypography
									className={ classes.marginTop }
									primary={
										<div className={ classes.flex }>
											<Typography variant="subtitle1">{ ticket.user?.firstname + ' ' + ticket.user?.lastname }</Typography>
										</div>
									}
									secondary={
										<Typography variant="subtitle2">
											{ t( 'common.subject' ) }: { ticket.subject }
										</Typography>
									}
								/>
								<ListItemSecondaryAction className={ classes.accountButtons }>
									<Chip
										style={{ color: statusColor[ ticket.status ], borderColor: statusColor[ ticket.status ] }}
										label={ ticketStatus[ ticket.status ] }
										deleteIcon={ <DoneIcon /> }
										variant="outlined"
									/>
								</ListItemSecondaryAction>
							</ListItemButton>
						) }
					</List>
				}
			</React.Fragment>
			<Divider />
			<List component="nav" disablePadding>
				<ListItemButton
					divider
					className={ classes.addGrey }
					onClick={ () => dispatch ( actions.openModal ( 'ticket', { userId: newUser } ) ) }
				>
					<ListItemText primary={ '+ ' +t( 'support.action' ) } />
				</ListItemButton>
			</List>
			{ waiter &&
				<Waiter />
			}
		</React.Fragment>
	)
}


const useStyles = makeStyles ( theme => ({
	list: {
		minHeight: 453,
		maxHeight: 620,
		overflowY: 'auto',
		padding: 0,
		'@media (max-width: 414px)': {
			minHeight: 0,
			maxHeight: 'auto'
		}
	},
	accountButton: {
		marginRight: theme.spacing ( 1 )
	},
	addGrey: {
		textAlign: 'center',
		background: theme.colors.addGrey
	},
	unread: {
		background: theme.colors.opacity
	}
}) );

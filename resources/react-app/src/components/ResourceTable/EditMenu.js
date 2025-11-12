import React, { useCallback } from 'react';
import { Menu, MenuItem } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useRequest } from 'hooks';
import actions from 'actions';


export default React.memo ( EditMenu );

function EditMenu ({ values, anchorEl, onClose, openModal, openDeleteModal, approve, resource, refresh })
{
	const { t } = useTranslation(),
		dispatch = useDispatch(),
		[ , request ] = useRequest ( 'restore', false, false, true ),
		approveModal = useCallback (
			values => dispatch (
				actions.openModal (
					'approve',
					{
						resource,
						values,
						refresh
					}
				)
			),
			[ dispatch, refresh, resource ]
		),
		restoreModal = useCallback (
			values => request ( resource, values.id ? values.id : values.Id ).then(
				( { response: { result: { message } } } ) => {
					dispatch (
						actions.openModal (
							'alert',
							{ icon: 'trophy', message }
						)
					)
				}).then( () => refresh() ),
			[ dispatch, resource, request, refresh ]
		);

	return (
		<Menu
			open={ !!anchorEl }
			{...{ anchorEl, onClose }}
		>
			{ 
				( resource === 'users' || resource === 'userRequests' ) && <NavLink key={ values?.id } to={ '/user/' + values?.id }  style={{ textDecoration: 'none', color: 'inherit' }}>
					<MenuItem>
						{ t( 'common.user' ) }
					</MenuItem>
				</NavLink>
			}
			{ !approve ?
				<MenuItem onClick={ () => { openModal ( values ); onClose(); } }>{ t( 'common.edit' ) }</MenuItem>
				:
				<MenuItem onClick={ () => { approveModal ( values ); onClose(); } }>{ t( 'common.approve' ) }</MenuItem>
			}
			{ values?.deleted_at ?
				<MenuItem onClick={ () => { restoreModal( values ); onClose(); } }>{ t( 'common.restore' ) }</MenuItem>
				:
				<MenuItem onClick={ () => { openDeleteModal ( values.id ? values.id : values.Id ); onClose(); } }>{ !approve ? t( 'common.delete' ) : t( 'common.decline' ) }</MenuItem>
			}
		</Menu>
	);
}

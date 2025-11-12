import React from 'react';
import { Menu, MenuItem } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';



export default React.memo ( EditMenu );

function EditMenu ({ values, anchorEl, onClose, openModal, openDeleteModal })
{
	const { t } = useTranslation();
	
	return (
		<Menu
			open={ !!anchorEl }
			{...{ anchorEl, onClose }}
		>
			{ 
				values?.firstname && <NavLink key={ values?.id } to={ '/user/' + values?.id }  style={{ textDecoration: 'none', color: 'inherit' }}>
					<MenuItem>
						{ t( 'common.user' ) }
					</MenuItem>
				</NavLink>
			}
			<MenuItem onClick={ () => { openModal ( values ); onClose(); } }>{ t( 'common.edit' ) }</MenuItem>
			<MenuItem onClick={ () => { openDeleteModal ( values.id ? values.id : values.Id ); onClose(); } }>{ t( 'common.delete' ) }</MenuItem>
		</Menu>
	);
}

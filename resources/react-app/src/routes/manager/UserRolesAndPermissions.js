import React, { useState, useEffect, useCallback } from 'react';
import {
	Grid,
	Box,
	Typography,
	FormGroup,
	FormControlLabel,
	Checkbox,
} from '@mui/material';
import { Waiter, ColorButton } from 'components';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';


export default function ManagerUserRolesAndPermissions ( { user } )
{
	const { t } = useTranslation(),
		[ roleWaiter, roleRequest ] = useRequest ( 'getRoles', false, false, true ),
		[ permissionWaiter, permissionrequest ] = useRequest ( 'getPermissions', false, false, true ),
		[ changeRolesWaiter, changeRoles ] = useRequest ( 'setRoles', false, false, true ),
		[ changePermissionsWaiter, changePermissions ] = useRequest ( 'setPermissions', false, false, true ),
		[ role, setRole ] = useState( user.roles ?? [] ),
		[ permission, setPermission ] = useState( user.permissions ?? [] ),
		[ roles, setRoles ] = useState([]),
		[ permissions, setPermissions ] = useState([]),
		permissionChange = (userPermission) => {
			if ( Object.keys(permission).indexOf( userPermission.slug) >= 0 ) {
				if ( permission[ userPermission.slug ] >= userPermission.level ) {
					permission[userPermission.slug] = userPermission.level - 1;
				} else if( permission[ userPermission.slug ] < userPermission.level ) {
					permission[userPermission.slug] = userPermission.level;
				} else if( permission[ userPermission.slug ] === 1 ) {
					delete permission[userPermission.slug];
				}
				setPermission( { ...permission } );
			} else {
				setPermission({ ...permission, [ userPermission.slug ]: userPermission.level });
				//console.warn({ ...permission, [ userPermission.slug ]: userPermission.level });
			} 
		},
		getPermissionCheck = (userPermission) => Object.keys(permission).indexOf( userPermission.slug ) >= 0 && permission[ userPermission.slug ] >= userPermission.level,
		saveRolesAndPermissions = useCallback(
			() => {
				changeRoles( { user_id: user.id, roles: role } );
				changePermissions( { user_id: user.id, permissions: permission } );
			},
			[ role, permission, changeRoles, changePermissions, user ]
		)

	useEffect (
		() => {	
			roleRequest ()
				.then ( ( { error, response } = {} ) => {
					if( response ) {
						setRoles ( response.result );
					}
			} );
			permissionrequest ()
				.then ( ( { error, response } = {} ) => {
					if( response ) {
						setPermissions ( response.result );
					}
			} );
		},
		[ user, roleRequest, permissionrequest ]
	);

	return (
		<Box p={ 3 }>
			<Grid container spacing={ 2 }>
				{ !roleWaiter && !permissionWaiter && !changeRolesWaiter && !changePermissionsWaiter ?
					<React.Fragment>
						<Grid item xs={ 12 } md={ 2 }>
							<Typography variant="h6">Roles</Typography>
							<FormGroup>
								{ roles.map( (userRole) => 
									<FormControlLabel
										key={ userRole.id }
										control={ <Checkbox checked={ role.filter( (role) => role === userRole.slug).length > 0 } /> }
										onChange={ () => {
											if ( role.filter( (role) => role === userRole.slug).length > 0) {
												setRole( role.filter( (role) => role !== userRole.slug) )
											} else {
												setRole([ ...role, userRole.slug ]);
											} 
										} }
										label={ t('common.' + userRole.slug ) }
									/>
								)}
							</FormGroup>
						</Grid>
						<Grid item xs={ 12 } md={ 10 }>
							<Typography variant="h6">Permissions</Typography>
							<Grid container> 
								<Grid item md={ 3 }>
									<FormGroup>
										{ permissions.filter( userPermission => !userPermission.name.startsWith('View') && !userPermission.name.startsWith('Edit') && !userPermission.name.startsWith('Delete') ).map( ( userPermission ) =>
											<FormControlLabel
												key={ userPermission.id }
												control={ <Checkbox checked={ getPermissionCheck(userPermission) } /> }
												onChange={ () => permissionChange( userPermission ) }
												label={ userPermission.name }
											/>
										)}
									</FormGroup>
								</Grid>
								<Grid item md={ 3 }>
									<FormGroup>
										{ permissions.filter( userPermission => userPermission.name.startsWith('View') ).map( ( userPermission ) =>
											<FormControlLabel
												key={ userPermission.id }
												control={ <Checkbox checked={ getPermissionCheck(userPermission) } /> }
												onChange={ () => permissionChange( userPermission ) }
												label={ userPermission.name }
											/>
										)}
									</FormGroup>
								</Grid>
								<Grid item md={ 3 }>
									<FormGroup>
										{ permissions.filter( userPermission => userPermission.name.startsWith('Edit') ).map( ( userPermission ) =>
											<FormControlLabel
												key={ userPermission.id }
												control={ <Checkbox checked={ getPermissionCheck(userPermission) } /> }
												onChange={ () => permissionChange( userPermission ) }
												label={ userPermission.name }
											/>
										)}
									</FormGroup>
								</Grid>
								<Grid item md={ 3 }>
									<FormGroup>
										{ permissions.filter( userPermission => userPermission.name.startsWith('Delete') ).map( ( userPermission ) =>
											<FormControlLabel
												key={ userPermission.id }
												control={ <Checkbox checked={ getPermissionCheck(userPermission) } /> }
												onChange={ () => permissionChange( userPermission ) }
												label={ userPermission.name }
											/>
										)}
									</FormGroup>
								</Grid>
							</Grid>
						</Grid>
						<Grid item xs={ 12 } container justifyContent='end'>
							<ColorButton
									variant="contained"
									color="secondary"
									onClick={ saveRolesAndPermissions }
								>
									{ t('common.save') }
								</ColorButton>
						</Grid>
					</React.Fragment>
					:
					<Waiter />
				}
			</Grid>
		</Box>
	)
}
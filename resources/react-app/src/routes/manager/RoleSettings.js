import React, { useState, useEffect, useMemo } from 'react';
import { Chip } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { TableComponent, Waiter } from 'components';
import { Edit, Visibility, Stars } from '@mui/icons-material';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';

const options = {
	filterType: 'dropdown',
	selectableRows: 'none',
	elevation: 0,
	responsive: 'simple'
},
icons = [
	<Visibility />,
	<Edit />,
	<Stars />
];


export default function RoleSettings ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		header = t( 'menu.roles' ),
		columns = useMemo (
			() => ([
				{
					name: 'id',
					label: t( 'common.id' ),
					options: {
						filter: false,
						sort: true
					}
				},
				{
					name: 'name',
					label: t( 'common.name' ),
					options: {
						filter: false,
						sort: true
					}
				},
				{
					name: 'slug',
					label: t( 'common.slug' ),
					options: {
						filter: true,
						sort: true
					}
				},
				{
					name: 'permissions',
					label: t( 'menu.permissions' ),
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							value.map ( ({ slug, level }) => 
								<Chip
									key={ slug }
									className={ classes.chip }
									avatar={ icons[ level - 1 ] } 
									label={ slug }
									variant="outlined"
								/>
							)
						)
					}
				},
			]),
			[ t, classes ]
		),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getRoles' );

	useEffect (
		() => {
			request ()
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
			});
		},
		[ request, classes ]
	);

	/*const data  = useMemo(
		() => [ tableData ],
		[ tableData ]
	);*/

	return (
		<React.Fragment>
			<TableComponent {...{ columns, data, options, header } } />
			{ waiter &&
				<Waiter />
			}
		</React.Fragment>
	)
}

const useStyles = makeStyles((theme) => ({
	chip: {
		marginRight: theme.spacing(1)
	}
}));
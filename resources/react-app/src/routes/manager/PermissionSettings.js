import React, { useState, useEffect, useMemo } from 'react';
import { TableComponent, Waiter } from 'components';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';

const options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'vertical'
	};


export default function PermissionSettings ()
{
	const [ data, setData ] = useState ( [] ),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'getPermissions' ),
		header = t( 'menu.permissions' ),
		levels = useMemo (
			() => ([
				t('levels.view'),
				t('levels.edit'),
				t('levels.fullAccess')
			]),
			[ t ]
		),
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
					name: 'level',
					label: t( 'common.level' ),
					options: {
						filter: true,
						sort: true
					}
				},
				{
					name: 'link',
					label: t( 'common.route' ),
					options: {
						filter: true,
						sort: true
					}
				},
			]),
			[ t ]
		);

	useEffect (
		() => {
			request ()
				.then ( ( { error, response } = {} ) => {
					response && setData (
						response.result.map (
							({ level, ...rest }) => ({ ...rest, level: levels[ level - 1 ] })
						)
					);
				});
			},
		[ request, levels ]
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

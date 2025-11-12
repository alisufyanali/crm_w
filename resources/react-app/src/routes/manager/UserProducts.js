import React, { useMemo } from 'react';
import { TableComponent } from 'components';
import { useTranslation } from 'react-i18next';

const options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	};


export default function ManagerUserProducts ( { user } )
{
	const { t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					name: 'id',
					label: t( 'common.id' ),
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
					name: 'comment',
					label:  t( 'common.comment' ),
					options: {
						filter: true,
						sort: false
					}
				}
			]),
			[ t ]
		),
		header = t( 'menu.products' );
		
	return (
		<TableComponent {...{ columns, data: user?.products, options, header } } />
	)
}
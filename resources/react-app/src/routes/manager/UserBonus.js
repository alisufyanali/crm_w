import React, { useMemo } from 'react';
import { TableComponent } from 'components';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';

const options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	};


export default function ManagerUserBonus ( { user } )
{
	const { t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					name: 'created_at',
					label: t( 'common.time' ),
					options: {
						filter: false,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							<React.Fragment> { format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ) } </React.Fragment>
						)
					}
				},
				{
					name: 'amount',
					label: t( 'common.amount' ),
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
		header = t( 'menu.bonus' );

	return (
		<TableComponent {...{ columns, data: user?.bonus_histories, options, header } } />
	)
}
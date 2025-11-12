import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ResourceTable } from 'components';

const modal = {
		inputs: [
			{
				name: 'id',
				type: 'hidden',
				required: false
			},
			'name',
			{
				name: 'description',
				type: 'textarea'
			},
			{
				name: 'value',
				type: 'textarea',
				multiline: true,
				maxRows: 10,
				md: 12
			}
		]
	};


export default function OtherSettings ()
{
	const { t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					Header: t( 'common.id' ),
					accessor: 'id'
				},
				{
					Header: t( 'common.name' ),
					accessor: 'name'
				},
				{
					Header: t( 'common.description' ),
					accessor: 'description'
				},
				{
					Header: t( 'common.value' ),
					accessor: 'value',
					Cell: ({ value }) => value.length > 124 ? value.substring(0, 124).concat('...') : value
				}
			]),
			[ t ]
		);

	return (
		<ResourceTable
			header={ t( 'menu.settings' ) }
			resource="settings"
			{...{ columns, modal }}
		/>
	);
}

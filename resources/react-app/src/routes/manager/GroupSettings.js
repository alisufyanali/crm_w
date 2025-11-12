import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{ name: 'id', type: 'hidden', required: false },
			'name',
			{ name: 'currency', select: true, resource: 'currencies' },
			{ name: 'type', select: true, resource: 'groupTypes' },
		]
	};


export default function GroupSettings ()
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
				Header: t( 'common.currency' ),
				accessor: 'currency',
				Cell: ({ value }) => value?.code || null
			},
			{
				Header: t( 'common.type' ),
				accessor: 'type'
			}
		]),
		[ t ]
	);
	
	return (
		<ResourceTable
			header={ t( 'menu.groups' ) }
			resource="groups"
			{...{ columns, modal }}
		/>
	);
}

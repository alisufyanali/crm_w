import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
	inputs: [
		{ name: 'id', type: 'hidden', required: false },
		'name',
		{ name: 'server_id', select: true, resource: 'servers' },
		{ name: 'groups', select: true, multiple: true, resource: 'groups' }
	]
};


export default function AccountTypeSettings ()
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
				Header: t( 'common.server' ),
				accessor: 'server_id',
				Cell: ({ value }) => value?.name || null,
				sortType: 'custom'
			},
			{
				Header: t( 'common.group' ),
				accessor: 'groups',
				Cell: ({ value }) => value?.map( group => group.name + '\n\n' ) ?? null
			}
		]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'menu.accountTypes' ) }
			resource="accountTypes"
			{...{ columns, modal }}
		/>
	);
}

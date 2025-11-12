import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{
				name: 'id',
				type: 'hidden',
				required: false,
			},
			'name',
			'url',
			'manager',
			{
				name: 'password',
				type: 'password'
			}
		]
	};


export default function ServerSettings ()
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
				Header: t( 'common.url' ),
				accessor: 'url'
			},
			{
				Header: t( 'common.manager' ),
				accessor: 'manager'
			}
		]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'menu.servers' ) }
			resource="servers"
			{...{ columns, modal }}
		/>
	);
}

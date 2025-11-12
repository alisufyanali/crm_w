import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{
				name: 'id',
				type: 'hidden'
			},
			'name',
			'url',
			{
				name: 'email',
				type: 'email'
			},
			'description'
		]
	};


export default function WhitelabelSettings ()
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
				Header: t( 'common.email' ),
				accessor: 'email'
			},
			{
				Header: t( 'common.description' ),
				accessor: 'description'
			}
		]),
		[ t ]
	);
		
	return (
		<ResourceTable
			header={ t( 'menu.whitelabels' ) }
			resource="whitelabels"
			{...{ columns, modal }}
		/>
	);
}

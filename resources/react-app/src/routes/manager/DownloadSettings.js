import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{
				'name': 'id',
				type: 'hidden',
				required: false
			},
			'name',
			'category',
			'url', 
			'icon'
		]
	};


export default function DownloadSettings ()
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
					Header: t( 'common.category' ),
					accessor: 'category'
				},
				{
					Header: t( 'common.url' ),
					accessor: 'url'
				},
				{
					Header: t( 'common.icon' ),
					accessor: 'icon'
				}
			]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'menu.downloads' ) }
			resource="downloads"
			{...{ columns, modal }}
		/>
	);
}

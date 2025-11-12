import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{
				name: 'id',
				type: 'hidden',
				required: false
			},
			'name',
			{
				name: 'whitelabels',
				select: true,
				multiple: true
			},
			'comment'
		]
	};


export default function ProductSettings ()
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
				Header: t( 'menu.whitelabels' ),
				accessor: 'whitelabels',
				Cell: ({ value }) => value.map ( ({ name }) => name ).join ( ', ' ),
				sortType: 'custom'
			},
			{
				Header: t( 'common.comment' ),
				accessor: 'comment'
			}
		]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'menu.products' ) }
			resource="products"
			{...{ columns, modal }}
		/>
	);
}

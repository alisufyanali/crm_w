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
			{
				'name': 'name',
				required: true
			},
			{
				'name': 'leverage',
				required: true
			},
		]
	};


export default function LeverageSettings ()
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
				Header: t( 'common.leverage' ),
				accessor: 'leverage'
			},
		]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'common.leverage' ) }
			resource="leverage"
			{...{ columns, modal }}
		/>
	);
}

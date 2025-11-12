import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';
import { capitalizeFirstLetter } from 'functions';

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
				'name': 'code',
				required: true
			},
			{
				'name': 'symbol',
				required: true
			},
			{
				'name': 'type',
				select: true,
				resource: 'currencyTypes',
				required: true
			}
		]
	};


export default function CurrencySettings ()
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
				accessor: 'code'
			},
			{
				Header: t( 'common.symbol' ),
				accessor: 'symbol'
			},
			{
				Header: t( 'common.type' ),
				accessor: 'type',
				Cell: ({ value }) => capitalizeFirstLetter(value)
			}
		]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'menu.currencies' ) }
			resource="currencies"
			{...{ columns, modal }}
		/>
	);
}

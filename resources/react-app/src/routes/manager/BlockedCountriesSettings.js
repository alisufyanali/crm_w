import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{ name: 'id', type: 'hidden', required: false },
			{ name: 'code', label: 'Country name', select: true, resource: 'countries', required: false },
		]
	};


export default function BlockedCountriesSettings ()
{
	const { t } = useTranslation(),
	columns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id'
			},
			{
				Header: t( 'profile.country' ),
				accessor: 'code'
			},
			{
				Header: t( 'common.name' ),
				accessor: 'name'
			},
		]),
		[ t ]
	);
	
	return (
		<ResourceTable
			header={ t( 'menu.blockedCountries' ) }
			resource="blockedCountries"
			{...{ columns, modal }}
		/>
	);
}

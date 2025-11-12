import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';

const modal = {
		inputs: [
			{ name: 'id', type: 'hidden', required: false },
			{ name: 'name' },
			{ name: 'address' },
			{ name: 'currency', select: true, resource: 'digitalCurrencies', required: false },
		]
	};

export default function UserWallets ({ user })
{
	const { t } = useTranslation();

	const columns = useMemo (
			() => ([
				{
					Header: t( 'common.id' ),
					accessor: 'id'
				},
				{
					Header: t( 'common.currency' ),
					accessor: 'currency',
					Cell: ({ value }) => value?.code || null
				},
				{
					Header: t( 'common.name' ),
					accessor: 'name'
				},
				{
					Header: t( 'withdrawalPreferences.digitalAddress' ),
					accessor: 'address'
				},
				{
					Header: t( 'common.time' ),
					accessor: 'created_at',
					Cell: ({ value }) => format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ),
				},
			]),
			[ t ]
		),
		resource = "wallet?user_id=" + user.id;

	return ( 
		<ResourceTable
			header={ t( 'withdrawalPreferences.digitalWallets' ) }
			resource={ resource }
			columns={ columns }
			{...{ modal }}
		/>
	)
}

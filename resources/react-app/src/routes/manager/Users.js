import React, { useMemo, useState } from 'react';
import { Paper } from '@mui/material';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';
import SearchColumnFilter from 'components/ResourceTable/SearchColumnFilter';
import { format, parseISO } from 'date-fns';

const modal = {
	inputs: [
		{ name: 'id', type: 'hidden', required: false },
		{ name: 'firstname' },
		{ name: 'lastname' },
		{ name: 'email', type: 'email', required: false },
		{ name: 'phone', required: false },
		{ name: 'leverage', select: true, resource: 'leverage', required: false },
		{ name: 'password', type: 'password', required: false },
		{ name: 'currency', select: true, resource: 'currencies', required: false },
		{ name: 'country', select: true, resource: 'countries', required: false },
		{ name: 'city', required: false },
		{ name: 'address', required: false },
		{ name: 'birthday', type: 'date', required: false },
		{ name: 'type', select: true, resource: 'accountTypes', required: false },
		{ name: 'products', select: true, multiple: true, resource: 'products', required: false }
	]
};

export default function ManagerUsers ()
{
	const { t } = useTranslation(),
		[ deleted, setDeleted ] = useState( false );

	const columns = useMemo (
			() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'profile.firstname' ),
				accessor: 'firstname',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'profile.lastname' ),
				accessor: 'lastname',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'common.email' ),
				accessor: 'email',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'common.currency' ),
				accessor: 'currency',
				Cell: ({ value }) => value?.code || null
			},
			{
				Header: t( 'profile.country' ),
				accessor: 'country',
				Cell: ({ value }) => value?.id || null
			},
			{
				Header: t( 'common.leverage' ),
				accessor: 'leverage',
				Cell: ({ value }) => value?.name || null
			},
			{
				Header: t( 'common.status' ),
				accessor: 'status',
			},
			{
				Header: t( 'profile.city' ),
				accessor: 'city',
				show: false,
			},
			{
				Header: t( 'profile.address' ),
				accessor: 'address',
				show: false,
			},
			{
				Header: t( 'profile.dateOfBirth' ),
				accessor: 'birthday',
				show: false,
			},
			{
				Header: t( 'profile.mobile' ),
				accessor: 'phone',
				show: false,
			},
			{
				Header: t( 'profile.products' ),
				accessor: 'products',
				Cell: ({ value }) => value.map( product => product.name ).join(',') || null,
				show: false,
			},
			{
				Header: t( 'common.type' ),
				accessor: 'type',
				Cell: ({ value }) => value?.name || null,
				show: false,
			},
			{
				Header: t( 'common.dateCreated' ),
				accessor: 'created_at',
				Cell: ({ value }) => format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ),
			},
			{
				Header: t( 'common.delete' ),
				accessor: 'deleted_at',
				show: false,
			},
		]),
		[ t ]
	);

	return (
		<Paper>
			{ !deleted &&
				<ResourceTable
					header={ t( 'partners.kyc' ) }
					resource="userRequests"
					{...{ columns, modal }}
				/>
			}
			<ResourceTable
				header={ t( 'menu.users' ) }
				resource={ deleted ? 'deleted/users' : 'users' }
				{...{ columns, modal, graveyard: true, deleted, toggleGraveyard: () => setDeleted( !deleted ) }}
			/>
		</Paper>
	);
}

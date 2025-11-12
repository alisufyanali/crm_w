import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';

const modal = {
	inputs: [
		{ name: 'id', type: 'hidden', required: false },
		{ name: 'comment', type: 'textarea' },
	]
};


export default function ManagerUserReferrals ( { user } )
{
	const { t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					Header: t( 'common.id' ),
					accessor: 'id'
				},
				{
					Header: t( 'profile.firstname' ),
					accessor: 'firstname'
				},
				{
					Header: t( 'profile.lastname' ),
					accessor: 'lastname'
				},
				{
					Header: t( 'common.email' ),
					accessor: 'email'
				},
				{
					Header: t( 'common.time' ),
					accessor: 'created_at',
					Cell: ({ value }) => format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ),
				},
			]),
			[ t ]
		),
		resource = "user/" + user?.id  + "/referrals";

	return (
		<ResourceTable
			header={ t( 'menu.referred' ) }
			resource={ resource }
			{...{ columns, modal, editable: false }}
		/>
	)
}
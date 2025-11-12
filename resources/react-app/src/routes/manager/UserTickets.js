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


export default function ManagerUserTickets ( { user } )
{
	const { t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					Header: t( 'common.id' ),
					accessor: 'id'
				},
				{
					Header: t( 'common.time' ),
					accessor: 'created_at',
					Cell: ({ value }) => format( parseISO( value ), 'MM/dd/yyyy HH:mm:ss' ),
				},
				{
					Header: t( 'common.subject' ),
					accessor: 'subject'
				},
				{
					Header: t( 'support.department' ),
					accessor: 'department'
				},
				{
					Header: t( 'common.status' ),
					accessor: 'status'
				}
			]),
			[ t ]
		),
		resource = "ticket?user_id=" + user.id;

	return (
		<ResourceTable
			header={ t( 'menu.support' ) }
			resource={ resource }
			{...{ columns, modal, editable: false }}
		/>
	)
}
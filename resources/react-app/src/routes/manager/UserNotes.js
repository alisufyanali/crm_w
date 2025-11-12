import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';
//import { format } from 'date-fns';

const modal = {
	inputs: [
		{ name: 'id', type: 'hidden', required: false },
		{ name: 'comment', type: 'textarea' },
	]
};


export default function ManagerUserNotes ( { user } )
{
	const { t } = useTranslation(),
		columns = useMemo (
			() => ([
				{
					Header: t( 'common.id' ),
					accessor: 'id'
				},
				{
					Header: t( 'common.comment' ),
					accessor: 'comment'
				}
			]),
			[ t ]
		),
		resource = "user/" + user?.id  + "/notes";

	return (
		<ResourceTable
			header={ t( 'menu.notes' ) }
			resource={ resource }
			{...{ columns, modal }}
		/>
	)
}
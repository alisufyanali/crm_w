import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
		inputs: [
			{ name: 'id', type: 'hidden', required: false },
			{ name: 'ipAddress', label: 'IP' },
			'comment'
		]
	};


export default function WhitelistIPSettings ()
{
	const { t } = useTranslation(),
	columns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id'
			},
			{
				Header: t( 'common.ip' ),
				accessor: 'ip'
			},
			{
				Header: t( 'common.comment' ),
				accessor: 'comment'
			},
		]),
		[ t ]
	);
	
	return (
		<ResourceTable
			header={ t( 'menu.whitelistIp' ) }
			resource="whitelistIps"
			{...{ columns, modal }}
		/>
	);
}

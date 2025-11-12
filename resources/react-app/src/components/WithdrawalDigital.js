import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';


export default React.memo ( WithdrawalDigital );

function WithdrawalDigital ()
{
	const { t } = useTranslation(),
		modal = {
			inputs: [
				{ name: 'id', type: 'hidden', required: false },
				{
					name: 'name',
					label: t('common.name'),
					required: true,
					xs: 12,
					md: 9
				},
				{
					name: 'currency',
					label: t('common.currency'),
					select: true,
					resource: 'digitalCurrencies',
					xs: 12,
					md: 3
				},
				{
					name: 'address',
					label: t('withdrawalPreferences.label'),
					xs: 12,
					md: 12
				},{
					name: "holder_first_name",
					label: 'First Name (Only PIX)',
					xs: 12,
					md: 6
				}, {
					name: "holder_last_name",
					label: 'Last Name (Only PIX)',
					xs: 12,
					md: 6
				}, {
					name: "cpf_cnpg",
					label: 'CPF/ CNPJ (Only PIX)',
					xs: 12,
					md: 12
				}, {
					name: "pix_key",
					label: 'PIX key (Only PIX)',
					xs: 12,
					md: 12
				},
			]
		},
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
					Header: t( 'withdrawalPreferences.digitalAddress' ),
					accessor: 'address'
				},
				{
					Header: t( 'common.currency' ),
					accessor: 'currency',
					Cell: ({ value }) => value?.code || null
				},{
					accessor: "holder_first_name",
					Header: 'Holder First Name',
				}, {
					accessor: "holder_last_name",
					Header: 'Holder Last Name',
				}, {
					accessor: "cpf_cnpg",
					Header: 'CPF/ CNPJ',
				}, {
					accessor: "pix_key",
					Header: 'PIX key',
				}
			]),
			[ t ]
		);
	return (
		<ResourceTable
			header={ t( 'withdrawalPreferences.digitalWallets' ) }
			resource="wallet"
			{...{ columns, modal }}
		/>
    );
}

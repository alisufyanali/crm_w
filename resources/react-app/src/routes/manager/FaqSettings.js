import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';

const modal = {
	inputs: [ 
		{ name: 'id', type: 'hidden', required: false },
		'category',
		'question',
		'answer'
	]
};


export default function FaqSettings ()
{
	const { t } = useTranslation(),
		columns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id'
			},
			{
				Header: t( 'common.category' ),
				accessor: 'category'
			},
			{
				Header: t( 'common.question' ),
				accessor: 'question'
			},
			{
				Header: t( 'common.answer' ),
				accessor: 'answer'
			}
		]),
		[ t ]
	);

	return (
		<ResourceTable
			header={ t( 'menu.faq' ) }
			resource="faqs"
			{...{ columns, modal }}
		/>
	);
}

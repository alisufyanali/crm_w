import React, { useEffect, useState } from 'react';
import { Field } from 'formik';
import { useTranslation } from 'react-i18next';
import { FormikTextField } from 'components';


export default function SearchColumnFilter({ column: { id, Header, filterValue, preFilteredRows, setFilter, field } })
{
	const [ count, setCount ] = useState( preFilteredRows.length ),
		{ t } = useTranslation();

	useEffect(
		() => {
			if(!!filterValue && filterValue !== '') {
				var result = preFilteredRows.filter( (item) => {
						var current = item.values[id];
						return current?.toString().includes(filterValue);
					})
				setCount(result.length);
			}
		},
		[ filterValue, id, preFilteredRows ]
	)

	return (
		<Field
			name={ id }
			label={ Header + ' (' + t( 'common.found' ) + ': ' + count  + ')'  }
			variant="outlined"
			fullWidth
			size="small"
			component={ FormikTextField }
			onChange={e => {
				setFilter(e.target.value || undefined) // Set undefined to remove the filter entirely
			}}
			placeholder={`${t('table.search')} ${count} ${t('table.records')}...`}
			{...field}
		/>
	)
}
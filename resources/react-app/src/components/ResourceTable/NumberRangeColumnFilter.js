import React from 'react';
import { Grid } from '@mui/material';
import { Field } from 'formik';
import { useTranslation } from 'react-i18next';
import { FormikTextField } from 'components';

// This is a custom UI for our 'between' or number range
// filter. It uses two number boxes and filters rows to
// ones that have values between the two
export default function NumberRangeColumnFilter({ column: { Header, filterValue = [], preFilteredRows, setFilter, id },})
{
	const { t } = useTranslation(),
		[min, max] = React.useMemo(() => {
		let min = preFilteredRows.length ? preFilteredRows[0].values[id] : 0
		let max = preFilteredRows.length ? preFilteredRows[0].values[id] : 0
		preFilteredRows.forEach(row => {
			min = Math.floor( Math.min(row.values[id], min) )
			max = Math.ceil( Math.max(row.values[id], max) )
		})
		return [min, max]
	}, [id, preFilteredRows])

	return (
		<Grid container spacing={ 2 } justifyContent="space-between" alignItems="center">
			<Grid item xs={ 6 }>
				<Field
					size="small"
					variant="outlined"
					fullWidth
					value={filterValue[0] || ''}
					type="number"
					component={ FormikTextField }
					onChange={e => setFilter((old = []) => [e.target.value ? parseInt(e.target.value, 10) : undefined, old[1]])}
					placeholder={`${Header} ${t('common.min')} (${min})`}
				/>
			</Grid>
			<Grid item xs={ 6 }>
				<Field
					size="small"
					variant="outlined"
					fullWidth
					value={filterValue[1] || ''}
					type="number"
					component={ FormikTextField }
					onChange={e => setFilter((old = []) => [old[0], e.target.value ? parseInt(e.target.value, 10) : undefined])}
					placeholder={`${Header} ${t('common.max')} (${max})`}
				/>
			</Grid>
		</Grid>
	)
}
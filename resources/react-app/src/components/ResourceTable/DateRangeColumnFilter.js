import React from 'react';
import { Grid, TextField } from '@mui/material';
import { parseISO, isBefore, isAfter } from 'date-fns';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { DateTimePicker } from '@mui/x-date-pickers';
import { useTranslation } from 'react-i18next';


export default function DateRangeColumnFilter( { column: { Header, filterValue = [], preFilteredRows, setFilter, id } })
{
	const { t } = useTranslation(),
		[ min, max ] = React.useMemo(() => {
		let min = preFilteredRows.length ? parseISO(preFilteredRows[0].values[id]) : null
		let max = preFilteredRows.length ? parseISO(preFilteredRows[0].values[id]) : null
		preFilteredRows.forEach(row => {
			min = isBefore( parseISO(row.values[id]), min) ? parseISO(row.values[id]) : min;
			max = isAfter( parseISO(row.values[id]), max) ? parseISO(row.values[id]) : max;
		})
		return [ min, max ]
	}, [ id, preFilteredRows ]);

	return (
		<LocalizationProvider dateAdapter={AdapterDateFns}>
			<Grid container spacing={ 2 } justifyContent="space-between" alignItems="center">
				<Grid item xs={ 6 }>
					<DateTimePicker
						label={ `${Header} ${t('common.min')} ${t('common.date')}` }
						value={ filterValue[0] ?? null }
						minDate={ min }
						maxDate={ max }
						onChange={(newValue) => setFilter( (old = [] ) => [ newValue ? newValue : null, old[1] ]) }
						renderInput={(params) => <TextField {...params} size="small" helperText={null} sx={{width: '100%'}} />}
					/>
				</Grid>
				<Grid item xs={ 6 }>
					<DateTimePicker
						label={ `${Header} ${t('common.max')} ${t('common.date')}` }
						value={ filterValue[1] ?? null }
						minDate={ min }
						maxDate={ Date.now() }
						onChange={ ( newValue ) => setFilter( ( old = [] ) => [ old[0], newValue ? newValue  : null ]) }
						renderInput={(params) => <TextField {...params} size="small" helperText={null} sx={{width: '100%'}} />}
					/>
				</Grid>
			</Grid>
		</LocalizationProvider>
	)
}
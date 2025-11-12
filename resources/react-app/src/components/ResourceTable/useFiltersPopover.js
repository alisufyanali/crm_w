import React, { useMemo, useState, useCallback } from 'react';
import { Popover, Grid, Box, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { Formik, Form } from 'formik';
import { ColorButton } from 'components';
import { useTranslation } from 'react-i18next';

const anchorOrigin = {
		vertical: 'top',
		horizontal: 'right'
	},
	transformOrigin = {
		vertical: 'top',
		horizontal: 'right'
	};


export default function useFiltersPopover ( filters, headerGroups, currentFilters, setAllFilters )
{
	const [ anchorEl, setAnchorEl ] = useState ( null ),
		openFiltersPopover = useCallback (
			e => setAnchorEl ( e.currentTarget ),
			[]
		),
		onClose = useCallback (
			() => setAnchorEl ( null ),
			[]
		);

	return {
		openFiltersPopover,
		filtersPopover: !filters ? null : (
			<FiltersPopover
				{...{ anchorEl, headerGroups, currentFilters, setAllFilters, onClose }}
			/>
		)
	};
}

const FiltersPopover = React.memo (
	function FiltersPopover ({ headerGroups, anchorEl, currentFilters, setAllFilters, onClose })
	{
		const initialValues = useInitialValues ( headerGroups, currentFilters ),
			{ t } = useTranslation(),
			onSubmit = useCallback (
				values => {
					setAllFilters ( Object.keys ( values ).map ( id => ({ id, value: values[ id ] }) ) );

					onClose();
				},
				[ setAllFilters, onClose ]
			),
			onReset = useCallback (
				() => {
					setAllFilters ( [] );
					onClose();
				},
				[ setAllFilters, onClose ]
			);

		return (
            <Popover
				open={ !!anchorEl }
				{...{ anchorEl, anchorOrigin, transformOrigin, onClose }}
			>
				<Formik enableReinitialize {...{ initialValues, onSubmit }}>
					<Form>
						<Box p={ 2 }>
							<Box mb={ 2 }>
								<Grid container alignItems="center" justifyContent="space-between">
									<Typography variant="h6">Filters</Typography>
									<IconButton onClick={ onClose } size="large">
										<CloseIcon />
									</IconButton>
								</Grid>
							</Box>
							<Box mb={ 2 }>
								<Grid container spacing={ 3 }>
									{ headerGroups.map ( headerGroup => headerGroup.headers.map ( column => ( !column.canFilter ? null :
										<Grid key={ column.id } item xs={ 6 }>
											{ column.render ( 'Filter' ) }
										</Grid>
									) ) ) }
								</Grid>
							</Box>
							<Grid container spacing={ 3 }>
								<Grid item xs={ 6 }>
									<ColorButton variant="contained" color="primary" onClick={ onReset }>
										{ t('common.reset') }
									</ColorButton>
								</Grid>
								<Grid container justifyContent="flex-end" item xs={ 6 }>
									<ColorButton type="submit" color="secondary" variant="contained" onClick={ onClose }>
										{ t('common.apply') }
									</ColorButton>
								</Grid>
							</Grid>
						</Box>
					</Form>
				</Formik>
			</Popover>
        );
	}
);


function useInitialValues ( headerGroups, currentFilters )
{
	return useMemo (
		() => {
			let res = {};

			headerGroups.forEach (
				headerGroup => headerGroup.headers.forEach (
					column => {
						if ( column.canFilter && column.filter === 'custom' ) res[ column.id ] = [ '__ALL__' ];
					}
				)
			);

			if ( currentFilters.length )
			{
				return currentFilters.reduce (
					( res, { id, value } ) => ({ ...res, [ id ]: value }),
					res
				);
			}

			return res;
		},
		[ headerGroups, currentFilters ]
	);
}

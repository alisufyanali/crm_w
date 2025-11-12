import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import { useTranslation } from 'react-i18next';
import { Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';

export default function LeadsSettings ()
{

const classes = useStyles(),
	{ t } = useTranslation(),
	modal = {
		inputs: [
		{	name: 'name',
			required: true
		},
		{
			name: 'url',
			label: t('common.url')
		}
	]
	},
	statusModal = {
		inputs: [
			{	name: 'name',
				label: t('common.name'),
				required: true
			},
			{
				name: 'value',
				label: t('common.value'),
				required: true
			}
		]
	},
	columns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id',
			},
			{
				Header: t( 'common.name' ),
				accessor: 'name',
			},
			{
				Header: t( 'common.url' ),
				accessor: 'url',
				Cell: ({ value }) => <a target="_blank" rel="noopener noreferrer" className={ classes.link } href={ value }>{ value }</a> || null
			},
			{
				Header: t( 'common.key' ),
				accessor: 'key',
			}
		]),
		[ t, classes ]
	),
	statusColumns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id',
			},
			{
				Header: t( 'common.name' ),
				accessor: 'name',
			},
			{
				Header: t( 'common.value' ),
				accessor: 'value',
			},
		]),
		[ t ]
	);
	
	return (
		<Grid container spacing={ 2 }>
			<Grid item xs={ 12 } md={ 6 }>
				<ResourceTable
					header={ t( 'menu.leadSources' ) }
					resource="lead/sources"
					{...{ columns, modal }}
				/>
			</Grid>
			<Grid item xs={ 12 } md={ 6 }>
				<ResourceTable
					header={ t( 'menu.leadStatuses' ) }
					resource="lead/status"
					{...{ columns: statusColumns, modal: statusModal }}
				/>
			</Grid>
		</Grid>
	);
}

const useStyles = makeStyles ( theme => ({
	link: {
		textDecoration: 'none'
	},
}));
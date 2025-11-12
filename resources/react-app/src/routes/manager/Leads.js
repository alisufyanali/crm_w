import React, { useMemo } from 'react';
import { ResourceTable } from 'components';
import DateRangeColumnFilter from 'components/ResourceTable/DateRangeColumnFilter';
import SearchColumnFilter from 'components/ResourceTable/SearchColumnFilter';
import { Grid, Paper } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { format, parseISO } from 'date-fns';

const modal = {
	inputs: [
		{ name: 'id', type: 'hidden' },
		'firstname',
		'lastname',
		'email',
		'phone',
		{ name: 'password', type: 'password' },
		{ name: 'source', select: true, resource: 'lead/sources' },
		{ name: 'status', select: true, resource: 'lead/status' }
	]
};


export default function ManagerLeads ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		kickoffLeads = useSelector ( st => st.kickoff.leads),
		columns = useMemo (
			() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id',
			},
			{
				Header: t( 'profile.firstname' ),
				accessor: 'firstname',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			
			{
				Header: t( 'profile.lastname' ),
				accessor: 'lastname',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'common.email' ),
				accessor: 'email',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'accounts.phone' ),
				accessor: 'phone',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'profile.country' ),
				accessor: 'country',
			},
			{
				Header: t( 'common.password' ),
				accessor: 'password',
			},
			{
				Header: t( 'common.status' ),
				accessor: 'status',
				Cell: ({ value }) => value.value ?? null
			},
			{
				Header: t( 'common.source' ),
				accessor: 'source',
				Cell: ({ value }) => <a target="_blank" rel="noopener noreferrer" className={ classes.link } href={ value.url }>{ value.name }</a> || null
			},
			{
				Header: t( 'common.date' ),
				accessor: 'created_at',
				Filter: DateRangeColumnFilter,
				filter: 'date',
				Cell: ({ value }) => value ? format( parseISO( value ), 'MM/dd/yyyy' ) : null
			}
		]),
		[ t, classes ]
	);

	var date = format( Date.now(), 'yyyy-MM-dd HH-mm-ss');

	return (
		<Paper>
			<Grid container>
				<Grid item xs={12}>
					<ResourceTable
						header={ t( 'menu.leads' ) }
						resource="leads"
						kickOff={ kickoffLeads }
						prepareDownload={ ( item ) => {
							delete item['status_id'];
							delete item['source_id'];
							delete item['affiliate_id'];
							delete item['created_at'];
							///item['created_at'] = format(parseISO(item['created_at']), 'yyyy-MM-dd');
							item['updated_at'] = format(parseISO(item['updated_at']), 'yyyy-MM-dd');
							item['source'] = item['source'].name;
							item['status'] = item['status'].value;
		
							return item;
						}}
						sheetName="Leads report"
						exportTitle={ "Portal Leads Report " + date }
						{...{ columns, modal }}
					/>
				</Grid>
			</Grid>
		</Paper>
	);
}

const useStyles = makeStyles ( theme => ({
	link: {
		textDecoration: 'none'
	},
}));
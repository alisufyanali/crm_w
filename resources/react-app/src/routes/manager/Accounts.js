import React, { useMemo, useState } from 'react';
import { ResourceTable } from 'components';
import { Grid, Paper } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { format, parseJSON } from 'date-fns';
import DateRangeColumnFilter from 'components/ResourceTable/DateRangeColumnFilter';
import SearchColumnFilter from 'components/ResourceTable/SearchColumnFilter';
import NumberRangeColumnFilter from 'components/ResourceTable/NumberRangeColumnFilter';

const modal = {
	inputs: [
		{ name: 'id', type: 'hidden', required: false },
		{ name: 'user', select: true, resource: 'users', search: true, xs: 12, md: 12 },
		{ name: 'serverID', select: true, resource: 'servers' },
		{ name: 'group', select: true, resource: 'groups' },
		{ name: 'leverage', select: true, resource: 'leverage' },
		{ name: 'Balance', type: 'number' },
		{ name: 'password', type: 'password', required: false },
	]
};


export default function ManagerAccounts ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ deleted, setDeleted ] = useState( false ),
		kickoffAccounts = useSelector ( st => st.kickoff.accounts),
		//settings = useSelector ( st => st.settings ),
		columns = useMemo (
			() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'common.name' ),
				accessor: 'user',
				Cell: ({ value }) => <Link className={ classes.link } to={ '/user/' + value?.id}>{ value?.name }</Link> || '',
				disableFilters:true
			},
			{
				Header: t( 'common.email' ),
				accessor: 'Email',
				filter: 'text',
				Filter: SearchColumnFilter
			},
			{
				Header: t( 'common.server' ),
				accessor: 'serverID',
				Cell: ({ value }) => value?.name || ''
			},
			{
				Header: t( 'common.group' ),
				accessor: 'group',
				Cell: ({ value }) => value?.name || ''
			},
			{
				Header: t( 'common.type' ),
				accessor: 'Type',
				Cell: ({ value }) => value?.name || ''
			},
			/*
			{
				Header: t( 'accounts.phone' ),
				accessor: 'Phone',
			},*/
			{
				Header: t( 'common.leverage' ),
				accessor: 'leverage',
				Cell: ({ value }) => '1:' + value?.name || ''
			},
			{
				Header: t( 'common.currency' ),
				accessor: 'currency',
				Cell: ({ value }) => value?.name || ''
			},
			{
				Header: t( 'account.balance' ),
				accessor: 'Balance',
				Cell: ({ value }) => value?.toFixed(2),
				Filter: NumberRangeColumnFilter,
				filter: 'between',
			},
			{
				Header: t( 'account.credit' ),
				accessor: 'Credit',
				Filter: NumberRangeColumnFilter,
				filter: 'between',
			},
			{
				Header: t( 'account.equity' ),
				accessor: 'Equity',
				Cell: ({ value }) => value?.toFixed(2),
				Filter: NumberRangeColumnFilter,
				filter: 'between',
			},
			{
				Header: t( 'account.margin' ),
				accessor: 'Margin',
				Cell: ({ value }) => value?.toFixed(2),
				Filter: NumberRangeColumnFilter,
				filter: 'between',
			},
			{
				Header: t( 'account.freeMargin' ),
				accessor: 'FreeMargin',
				Cell: ({ value }) => value?.toFixed(2),
				Filter: NumberRangeColumnFilter,
				filter: 'between',
			},
			{
				Header: t( 'accounts.lastLogin' ),
				accessor: 'LastLoginTime',
				Cell: ({ value }) => value ? format( parseJSON( value ), 'MM/dd/yyyy' ) : '',
				Filter: DateRangeColumnFilter,
				filter: 'date',
			}
		]),
		[ t, classes ]
	),
	leverageColumns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id'
			},
			{
				Header: t( 'common.account' ),
				accessor: 'account_id'
			},
			{
				Header: t( 'common.user' ),
				accessor: 'user',
				Cell: ({ value }) => <Link className={ classes.link } to={ '/user/' + value?.id}>{ value?.firstname + ' ' + value?.lastname }</Link> || ''
			},
			{
				Header: t( 'common.leverage' ),
				accessor: 'leverage',
				Cell: ({ value }) => '1:' + value?.leverage || ''
			},
			{
				Header: t( 'common.status' ),
				accessor: 'status'
			},
			{
				Header: t( 'common.date' ),
				accessor: 'created_at',
				Cell: ({ value }) => value ? format( parseJSON( value ), 'MM/dd/yyyy' ) : ''
			}
		]),
		[ t, classes ]
	),
	liveColumns = useMemo (
		() => ([
			{
				Header: t( 'common.id' ),
				accessor: 'id',
			},
			{
				Header: t( 'common.user' ),
				accessor: 'user',
				Cell: ({ value }) => <Link className={ classes.link } to={ '/user/' + value?.id}>{ value?.firstname + ' ' + value?.lastname }</Link> || ''
			},
			{
				Header: t( 'common.leverage' ),
				accessor: 'leverage',
				Cell: ({ value }) => '1:' + value?.leverage || ''
			},
			{
				Header: t( 'common.status' ),
				accessor: 'status'
			},
			{
				Header: t( 'common.date' ),
				accessor: 'created_at',
				Cell: ({ value }) => value ? format( parseJSON( value ), 'MM/dd/yyyy' ) : ''
			}//.000000Z
		]),
		[ t, classes ]
	);

	return (
		<Paper>
			{ !deleted &&
				<Grid container>
					<Grid item xs={12} md={5}>
						<ResourceTable
							header={ t( 'menu.liveAccountRequests' ) }
							resource="liveRequests"
							{...{ columns: liveColumns, approve: true }}
						/>
					</Grid>
					<Grid item xs={12} md={7}>
						<ResourceTable
							header={ t( 'menu.leverageRequests' ) }
							resource="leverageRequests"
							{...{ columns: leverageColumns, approve: true }}
						/>
					</Grid>
				</Grid>
			}
			<Grid container>
				<Grid item xs={12}>
					<ResourceTable
						header={ t( 'menu.accounts' ) }
						resource={ deleted ? 'deleted/accounts' : 'accounts' }
						kickOff={ kickoffAccounts }
						{...{ columns, modal, importButton: true, graveyard: true, deleted, toggleGraveyard: () => setDeleted( !deleted )  }}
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
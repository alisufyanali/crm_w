import React, { useState, useCallback, useEffect } from 'react';
import {
    Table,
	TableContainer,
    TableBody,
    TableCell,
    TableSortLabel,
    TableHead,
    TableRow,
    TableFooter,
    TablePagination,
    ThemeProvider,
    StyledEngineProvider
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Waiter } from 'components';
import EditMenu from './EditMenu';
import EditButton from './EditButton';
import ImportButton from './ImportButton';
import GraveyardButton from './GraveyardButton';
import Header from './Header';
import EmptyTable from './EmptyTable';
import TablePaginationActions from './TablePaginationActions';
import useFiltersPopover from './useFiltersPopover';
import DefaultColumnFilter from './DefaultColumnFilter';
import { useTable, usePagination, useFilters, useSortBy } from 'react-table';
import { utils, writeFile } from 'xlsx';
import * as defaultSortTypes from 'react-table/src/sortTypes';
import { useDispatch } from 'react-redux';
import { useRequest } from 'hooks';
import actions from 'actions';
import theme from 'theme';
import clsx from 'clsx';
import { isAfter, isBefore, parseISO } from 'date-fns';
import * as matchSorter from 'match-sorter';


const defaultColumn = {
		Filter: DefaultColumnFilter,
		filter: 'custom'
	},
	rowsPerPageOptions = [ 10, 25, 50 ],
	filterTypes = {
		fuzzyText: fuzzyTextFilterFn,
		custom: ( rows, id, filterValue ) => {
			if ( !filterValue || filterValue[ 0 ] === '__ALL__' ) return rows;

			const res = rows.filter ( row => checkRow ( row.values[ id ] ) );

			return res;

			function checkRow ( value )
			{
				if ( Array.isArray ( value ) ) return value.some ( checkRow );

				return filterValue.includes ( value && typeof value === 'object' ? value.id : value );
			}
		},
		date: ( rows, id, filterValue ) => {
			let start = filterValue[0];
			let end = filterValue[1];
			return rows.filter( val => isBefore( start, parseISO( val.original[id] ) ) && isAfter( end, parseISO( val.original[id] ) ) );
		}
	},
	sortTypes = {
		custom: ( rowA, rowB, id, desc ) => {
			const index = rowA.cells.findIndex ( cell => cell.column.id === id ),
				getVal = row => row.cells[ index ].column.Cell ({ value: row.values[ id ] }),
				valA = getVal ( rowA ),
				valB = getVal ( rowB );

			return defaultSortTypes.basic (
				{ values: { [ id ]: valA } },
				{ values: { [ id ]: valB } },
				id
			);
		}
	};

filterTypes.custom.autoRemove = val => !val || val[ 0 ] === '__ALL__';
// Let the table remove the filter if the string is empty
filterTypes.fuzzyText.autoRemove = val => !val


export default React.memo ( ResourceTable );

function ResourceTable ({ header, resource, columns: initialColumns, editable = true, pagination = true, filters = true, modal = {}, importButton, graveyard, deleted, toggleGraveyard, approve = false, kickOff: kickOff2, prepareDownload, sheetName, exportTitle })
{
	const dispatch = useDispatch(),
		classes = useStyles(),
		[ kickOff, setKickoff ] = useState ( 0 ),
		[ hide, setHide ] = useState( false ),
		[ data, setData ] = useState ( [] ),
		openModal = useCallback (
			values => dispatch (
				actions.openModal (
					'schema',
					{
						schema: modal,
						resource,
						values,
						data,
						refresh: () => setKickoff ( n => n + 1 ),
						setData
					}
				)
			),
			[ modal, resource, data, dispatch ]
		),
		openDeleteModal = useCallback (
			id => dispatch (
				actions.openModal (
					'delete',
					{
						id,
						resource,
						refresh: () => setKickoff ( n => n + 1 )
					}
				)
			),
			[ resource, dispatch ]
		),
		openImportModal = useCallback (
			() => dispatch (
				actions.openModal (
					'import',
					{
						resource,
						refresh: () => setKickoff ( n => n + 1 )
					}
				)
			),
			[ dispatch, resource ]
		),
		editMenu = useEditMenu ( openModal, openDeleteModal, approve, resource, setKickoff ),
		openEditMenu = editMenu.open,
		[ columns, setColumns ] = useState ( initialColumns ),
		initialHiddenColumns = columns.filter(col => col.show === false).map(col => col.accessor),
		{
			getTableProps,
			getTableBodyProps,
			headerGroups,
			rows,
			page,
			allColumns,
			prepareRow,
			gotoPage,
			setPageSize,
			setAllFilters,
			state: { pageSize, pageIndex, filters: currentFilters, hiddenColumns }
		} = useTable (
			{
				columns,
				defaultColumn, // filters
				filterTypes, // filters
				sortTypes,
				data,
				initialState: {
					pageSize: rowsPerPageOptions[ 0 ],
					pageIndex: 0,
					hiddenColumns: initialHiddenColumns
				},
				autoResetHiddenColumns: false,
				autoResetPage: false
			},
			filters && useFilters,
			useSortBy,
			pagination && usePagination
		),
		[ waiter, request ] = useRequest ( 'resource', false, false, true ),
		onChangePage = useCallback (
			( e, page ) => gotoPage ( page ),
			[ gotoPage ]
		),
		onChangeRowsPerPage = useCallback (
			e => setPageSize ( e.target.value ),
			[ setPageSize ]
		),
		exportDownload = useCallback (
			() => {
				var preparedData = rows.map( ( row ) => row.original ).map( prepareDownload );
				var sheet = utils.json_to_sheet( preparedData );
				/* convert from array of arrays to workbook */
				var report = utils.book_new();
				utils.book_append_sheet(report, sheet, sheetName );
				writeFile(report, exportTitle +  ".xlsx", { type:'file', bookType:"xlsx" });
			},
			[ rows, prepareDownload, exportTitle, sheetName ]
		),
		{ openFiltersPopover, filtersPopover } = useFiltersPopover ( filters, headerGroups, currentFilters, setAllFilters );

	useEffect (
		() => {
			request ( resource )
				.then ( ( { error, response } = {} ) => {
					if ( !error )
					{
						//skipPageResetRef.current = true;
						setData ( response?.result || [] );
					}
				} );
		},
		[ resource, request, kickOff, kickOff2 ]
	);

	useEffect (
		() => {
			if ( editable )
			{
				setColumns ([
					...initialColumns,
					{
						disableSortBy: true,
						disableFilters: true,
						accessor: 'editableCell',
						Cell: ({ row: { values } }) => <EditButton onClick={ e => openEditMenu ( e, values ) } />
					}
				]);
			}
			else setColumns ( initialColumns );
		},
		[ initialColumns, editable, openEditMenu ]
	);

	return (
        <React.Fragment>
			<StyledEngineProvider injectFirst>
				<ThemeProvider theme={ theme }>
					<Header
						filtered={ filters && currentFilters.length }
						openFiltersPopover={ filters && openFiltersPopover }
						add={ ( editable && !approve ) && openModal }
						exportDownload={ prepareDownload ? exportDownload : false }
						graveyardButton={ graveyard && <GraveyardButton deleted={ deleted } onClick={ e => toggleGraveyard() }/>}
						importButton={ importButton && <ImportButton onClick={ e => openImportModal ( e ) } /> }
						{...{ resource, header, allColumns, hiddenColumns, hide, setHide, initialHiddenColumns }}
					/>
					{ data.length > 0 ?
						<div className={ clsx( classes.table, hide ? classes.hide : '' ) }>
							<TableContainer>
								<Table size="small" { ...getTableProps() }>
									<TableHead>
										{ headerGroups.map ( headerGroup => (
											<TableRow { ...headerGroup.getHeaderGroupProps() }>
												{ headerGroup.headers.map ( column => (
													<TableCell { ...column.getHeaderProps() }>
														{ column.canSort ?
															<TableSortLabel
																active={ column.isSorted }
																direction={ column.isSortedDesc ? 'desc' : 'asc' }
																onClick={ column.getSortByToggleProps().onClick }
															>
																{ column.render ( 'Header' ) }
															</TableSortLabel>
															:
															column.render ( 'Header' )
														}
													</TableCell>
												) ) }
											</TableRow>
										) ) }
									</TableHead>
									<TableBody { ...getTableBodyProps() }>
										{ ( pagination ? page : rows ).map ( ( row, i ) => {
											prepareRow ( row );

											return (
												<TableRow hover { ...row.getRowProps() }>
													{ row.cells.map ( cell => (
														<TableCell align={ cell.column.id === 'editableCell' ? 'right' : 'left'} { ...cell.getCellProps() }>
															{ cell.render ( 'Cell' ) }
														</TableCell>
													) ) }
												</TableRow>
											);
										} ) }
									</TableBody>
									{ pagination && data.length > rowsPerPageOptions[ 0 ] &&
										<TableFooter>
											<TableRow>
												<TablePagination
													count={ rows.length }
													rowsPerPage={ pageSize }
													page={ Math.min ( pageIndex, Math.floor ( rows.length / pageSize ) ) } // prevent error in console
													ActionsComponent={ TablePaginationActions }
													{...{ rowsPerPageOptions, onPageChange: onChangePage, onRowsPerPageChange: onChangeRowsPerPage }}
												/>
											</TableRow>
										</TableFooter>
									}
								</Table>
							</TableContainer>
						</div>
						:
						<EmptyTable />
					}
					{ editable &&
						<EditMenu { ...editMenu.props } />
					}
					{ filters && filtersPopover }
					{ waiter &&
						<Waiter />
					}
				</ThemeProvider>
			</StyledEngineProvider>
		</React.Fragment>
    );
}

const useStyles = makeStyles ( theme => ({
	header: {
		paddingLeft: theme.spacing( 5 ),
	},
	table: {
		overflow: 'hidden',
	},
	hide: {
		maxHeight: 0,
	}
}));

function fuzzyTextFilterFn(rows, id, filterValue) {
	return matchSorter(rows, filterValue, { keys: [row => row.values[id]] })
  }

function useEditMenu ( openModal, openDeleteModal, approve = false, resource, setKickoff )
{
	const [ anchorEl, setAnchorEl ] = useState ( null ),
		[ values, setValues ] = useState ( undefined ),
		onClose = useCallback (
			() => setAnchorEl ( null ),
			[]
		),
		open = useCallback (
			( e, values ) => {
				setValues ( values );
				setAnchorEl ( e.currentTarget );
			},
			[]
		);

	return {
		props: { values, anchorEl, onClose, openModal, openDeleteModal, approve, resource, refresh: () => setKickoff ( n => n + 1 ) },
		open
	};
}

import React from 'react';
import MUIDataTable from 'mui-datatables';
import { useTranslation } from 'react-i18next';


export default function TableComponent ({ title, data, columns, options })
{
	const { t } = useTranslation(),
		textLabels = {
			body: {
				noMatch: t( 'error.noMatch' ),
				toolTip: t( 'table.sort' ),
				columnHeaderTooltip: column => t('table.sortFor') + column.label
			},
			pagination: {
				next: t( 'table.next' ),
				previous: t( 'table.next' ),
				rowsPerPage: t( 'table.rowsPerPage' ),
				displayRows: t( 'table.displayRows' ),
			},
			toolbar: {
				search: t( 'table.search' ),
				downloadCsv: t( 'table.csv' ),
				print: t( 'table.print' ),
				viewColumns: t( 'table.viewColumns' ),
				filterTable: t( 'table.filterTable' ),
			},
			filter: {
				all: t( 'table.all' ),
				title: t( 'table.filters' ),
				reset: t( 'table.reset' ),
			},
			viewColumns: {
				title: t( 'table.showColumns' ),
				titleAria: t( 'table.showColumnsTitle' ),
			},
			selectedRows: {
				text: t( 'table.rowsSelected' ),
				delete: t( 'table.rowsSelected' ),
				deleteAria: t( 'table.deleteSeleted' ),
			},
		};
	return (
		<MUIDataTable
			title={ title }
			data={ data }
			columns={ columns }
			options={ { ...options, textLabels } }
		/>
    );

}

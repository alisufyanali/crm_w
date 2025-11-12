import React, { useMemo } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import { Typography } from '@mui/material';
import { useRequest } from 'hooks';
import { StatementImage, Waiter, TableComponent } from 'components';
import { useTranslation } from 'react-i18next';
import { format, parseISO } from 'date-fns';


export default function UploadTable ({ uploads, setUploads })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		typeArr = useMemo (
			() => (
				{
					'id_front': t( 'uploadTable.idFront' ),
					'id_back': t( 'uploadTable.idBack' ),
					'passport': t( 'uploadTable.passport' ),
					'address': t( 'uploadTable.proofOfAddress' ),
				}
			),
			[ t ]
		),
		[ waiter, deleteUpload ] = useRequest( 'deleteUpload' ),
		columns = useMemo (
			() => ([
				{
					name: 'id',
					label: <Typography variant="h6" className={ classes.header }>{ t( 'uploadTable.image' ) }</Typography>,
					options: {
						filter: false,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => {
							return (
								<StatementImage {...{ id: value } } />
							);
						},
					},
				},
				{
					name: 'created_at',
					label: <Typography variant="h6" className={ classes.header }>{ t( 'uploadTable.dateAndTime' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => {
							return format( parseISO(value), 'dd/MM/yyyy HH:mm:ss');
						},
					}
				},
				{
					name: 'type',
					label: <Typography variant="h6" className={ classes.header }>{ t( 'common.type' ) }</Typography>,
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => {
							return typeArr[ value ];
						},
					}
				},
				{
					name: 'status',
					label: <Typography variant="h6" className={ classes.header }>{ t( 'common.status' ) }</Typography>,
					options: {
						filter: true,
						sort: true
					},
				},
				{
					name: 'comment',
					label: <Typography variant="h6" className={ classes.header }>{ t( 'common.comment' ) }</Typography>,
					options: {
						filter: false,
						sort: false
					}
				},
				{
					name: 'status',
					label: <p></p>,
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => {
							if( value === 'Approved' ) {
								return <span style={{ color: 'red' }}>✘</span>
							} else if( value === 'Rejected' ) {
								return <span style={{ color: 'green' }}>✔</span>
							}
						},
					},
				},
			]),
			[ t, typeArr, classes ]
		),
	options = {
		filterType: 'dropdown',
		selectableRows: 'single',
		elevation: 0,
		filter: false,
		search: false,
		print: false,
		download: false,
		viewColumns: false,
		customToolbar: null,
		responsive: 'standard',
		onRowsDelete: ( callback ) => {
			Object.keys( callback.lookup ).map( ( current, arr ) => {
				deleteUpload ( uploads[ current ].id );
				const newData = uploads.slice();
				newData.splice( current, 1 );
				setUploads( newData );
				return newData;
			}, [] );
		}
	};

	return (
		<React.Fragment>
			{ !waiter ?
				<TableComponent
					data={ uploads }
					columns={ columns }
					options={ options }
					className={ classes.table }
				/>
				:
				<Waiter />
			}
		</React.Fragment>
	);
};

const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
	},
	table: {
		width: '100%'
	},
	header: {
		color: theme.palette.primary.main
	}
}) );

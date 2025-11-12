import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { TableComponent, Waiter } from 'components';
import { Typography, IconButton, TableRow, TableCell } from '@mui/material';
import { Close, Done } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import { format, parseISO } from 'date-fns';


export default function ManagerPartnerRequests ( { partnerRequest, setPartners } )
{
	const [ data, setData ] = useState ( [] ),
		{ t } = useTranslation(),
		partnerTypes = {
			'partner': t( 'partner.ib' ),
			'affiliate': t( 'partner.affiliate' ),
		},
		header = t( 'partners.partnerRequests' ),
		[ waiter, request ] = useRequest ( 'getPartnerRequests' ),
		[ , editRequest ] = useRequest ( 'editPartner', false, false, true ),
		onSubmit = useCallback (
			( values ) => editRequest ( values )
				.then ( ({ error, response: { result } = {} }) => {
					const newData = data.slice(),
					index = newData.findIndex ( ({ id }) => id === result?.request?.id );
					newData[ index ] = result?.request;
					setData( newData );
					partnerRequest ()
						.then ( ( { error, response } = {} ) => {
							response && setPartners( response.result );
						} );
				} ),
			[ data, editRequest, partnerRequest, setPartners ]
		),
		yesNo = useMemo (
			() => (
				{
					'Yes': t( 'common.yes' ),
					'No': t( 'common.no' ),
				}
			),
			[ t ]
		),
		status = useMemo (
			() => (
				{
					'Approved': t( 'status.approved' ),
					'Rejected': t( 'status.rejected' ),
					'Pending': t( 'status.pending' ),
				}
			),
			[ t ]
		),
		industries = useMemo (
			() => (
				{
					'Internet': t( 'partner.join.internet' ),
					'Finance': t( 'partner.join.finance' ),
					'Services': t( 'partner.join.services' ),
				}
			),
			[ t ]
		),
		columns = useMemo (
			() => ([
				{
					name: 'user_id',
					label: t( 'common.user' ) + ' ' + t( 'common.id' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'partner_type',
					label: t( 'partners.type' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							partnerTypes[ value ]
						)
					}
				},
				{
					name: 'work_industry',
					label: t( 'partner.join.workLabel' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							industries[ value.charAt(0).toUpperCase() + value.slice(1) ]
						)
					}
				},
				{
					name: 'average_deposit',
					label: t( 'partners.averageDeposit' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'has_office',
					label: t( 'partners.hasOffice' ),
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							yesNo[ value ]
						)
					}
				},
				{
					name: 'other_broker',
					label: t( 'partners.otherBroker' ),
					options: {
						filter: true,
						sort: true,
						customBodyRender: (value, tableMeta, updateValue) => (
							yesNo[ value ]
						)
					}
				},
				{
					name: 'clients',
					label: t( 'partners.clients' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'volume',
					label: t( 'partners.volume' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'website',
					label: t( 'partners.website' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							yesNo[ value ]
						)
					}
				},
				{
					name: 'currency',
					label: t( 'profile.currency' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							value.code
						)
					}
				},
				{
					name: 'status',
					label: t( 'common.status' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							status[ value ]
						)
					}
				},
				{
					name: 'user',
					options: {
						display: false
					}
				},
				{
					name: 'id',
					label: t( 'partners.changeStatus' ),
					options: {
						filter: false,
						sort: false,
						setCellHeaderProps: () => ({ style: {display: 'flex', justifyContent: 'flex-end' }}),
						customBodyRender: (value, tableMeta, updateValue) => (
							<div style={{ display: 'flex', justifyContent: 'flex-end'}}>
								<IconButton
                                    onClick={ () => onSubmit( { id: value, status: t('status.approved') } ) }
                                    size="large">
									<Done />
								</IconButton>
								<IconButton
                                    onClick={ () => onSubmit( { id: value, status: t('status.rejected')  } ) }
                                    size="large">
									<Close />
								</IconButton>
							</div>
						)
					}
				}
			]),
			[ t, status, industries, yesNo, onSubmit, partnerTypes ]
		),
	options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		expandableRows: true,
		expandableRowsHeader: false,
		expandableRowsOnClick: false,
		isRowExpandable: (dataIndex, expandedRows) => {
			if (dataIndex === 3 || dataIndex === 4) return false;

			// Prevent expand/collapse of any row if there are 4 rows expanded already (but allow those already expanded to be collapsed)
			if (expandedRows.data.length > 4 && expandedRows.data.filter(d => d.dataIndex === dataIndex).length === 0) return false;
				return true;
			},
		renderExpandableRow: (rowData, rowMeta) => {
			return (
				<TableRow>
					<TableCell>
					</TableCell>
					<TableCell colSpan={ 2 }>
						<Typography variant="body2">{ t( 'common.name' ) }: { rowData[11].firstname + ' ' + rowData[11].lastname }</Typography>
						<Typography variant="body2">{ t( 'partners.kyc' ) }: { rowData[11].status }</Typography>
					</TableCell>
					<TableCell colSpan={ 2 }>
						<Typography variant="body2">{ t( 'common.email' ) }: { rowData[11].email }</Typography>
						<Typography variant="body2">{ t( 'accounts.phone' ) }: { rowData[11].phone }</Typography>
					</TableCell>
					<TableCell colSpan={ 2 }>
						<Typography variant="body2">{ t( 'profile.country' ) }: { rowData[11].country }</Typography>
						<Typography variant="body2">{ t( 'profile.city' ) }: { rowData[11].city }</Typography>
					</TableCell>
					<TableCell colSpan={ 2 }>
						<Typography variant="body2">{ t( 'profile.state' ) }: { rowData[11].state }</Typography>
						<Typography variant="body2">{ t( 'profile.postalCode' ) }: { rowData[11].zipcode }</Typography>
					</TableCell>
					<TableCell colSpan={ 3 }>
						<Typography variant="body2">{ t( 'profile.address' ) }: { rowData[11].address }</Typography>
						<Typography variant="body2">{ rowData[11].verified_at ? t( 'partners.verifiedAt' ) + ':' + format( parseISO( rowData[11].verified_at ), 'dd/MM/yyyy') : null }</Typography>
					</TableCell>
				</TableRow>
			);
		},
		elevation: 0,
	};

	useEffect (
		() => {
			request ()
				.then ( ( { error, response } = {} ) => {
					response && setData( response.result );
				} );
		},
		[ request ]
	);

	return (
		<React.Fragment>
			<TableComponent {...{ columns, data, options, header } } />
			{ waiter &&
				<Waiter />
			}
		</React.Fragment>
	)
}

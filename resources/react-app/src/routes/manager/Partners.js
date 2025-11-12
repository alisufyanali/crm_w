import React, { useState, useEffect, useMemo } from 'react';
import { TableComponent, Waiter } from 'components';
import { PartnerRequests } from 'routes/manager';
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';

const options = {
		filterType: 'dropdown',
		selectableRows: 'none',
		elevation: 0,
		responsive: 'simple'
	};


export default function ManagerPartners ()
{
	const [ data, setData ] = useState ( [] ),
		{ t } = useTranslation(),
		[ waiter, request ] = useRequest ( 'getPartners' ),
		columns = useMemo (
			() => ([
				{
					name: 'id',
					label: t( 'common.user' ) + ' ' + t( 'common.id' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'firstname',
					label: t( 'profile.firstname' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'lastname',
					label: t( 'profile.lastname' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'email',
					label: t( 'common.email' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'phone',
					label: t( 'accounts.phone' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'country',
					label: t( 'profile.country' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'state',
					label: t( 'profile.state' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'status',
					label: t( 'common.status' ),
					options: {
						filter: true,
						sort: false
					}
				},
				{
					name: 'roles',
					label: t( 'partners.role' ),
					options: {
						filter: true,
						sort: false,
						customBodyRender: (value, tableMeta, updateValue) => (
							value.map(child => child.name).join(",")
						)
					},
				}
			]),
			[ t ]
		),
		header = t( 'menu.partners' );

	useEffect (
		() => {
			request ()
				.then ( ( { error, response } = {} ) => {
					response && setData( response.result );
				} );
		},
		[ request ]
	);

	return ( !waiter ?
		<React.Fragment>
			<PartnerRequests {...{ partnerRequest: request, setPartners: setData } } />
			<br />
			<TableComponent {...{ columns, data, options, header } } />
		</React.Fragment>
		:
		<Waiter />
	)
}

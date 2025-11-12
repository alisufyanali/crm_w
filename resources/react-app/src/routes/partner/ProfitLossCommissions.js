import React, { useState, useEffect, useMemo } from 'react';
import {
	Grid,
	Typography,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { Waiter, TableComponent } from 'components';
import { useRequest } from 'hooks';
import theme from 'theme';


export default function ProfitLossCommissions ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState([]),
		[ waiter, request ] = useRequest ( 'getProfitsCommissions', false, false, true );

	useEffect (
		() => {
			request ()
				.then ( ( { error, response: { result } = {} }) => {
					setData ( result );
				} );
		},
		[ request ]
	);

	const columns = useMemo (
		() => ([
			{
				name: "Account",
				label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'common.account' ) }</Typography>,
				options: {
					filter: false,
					sort: true,
				}
			},
			{
				name: "CommissonPerLot",
				label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'partner.commission' )  + ' / ' + t('partner.lot') }</Typography>,
				options: {
					filter: true,
					sort: true,
				}
			},
			{
				name: "Volume",
				label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'partners.volume' ) }</Typography>,
				options: {
					filter: false,
					sort: true,
					customBodyRender: ( value ) => {
						return value.toFixed(2);
					},
				}
			},
			{
				name: "Commission",
				label: <Typography variant="h6" color={ theme.palette.primary.main }>{ t( 'partner.commission' ) }</Typography>,
				options: {
					filter: true,
					sort: true,
					customBodyRender: ( value ) => {
						return value.toFixed(2);
					},
				}
			}
		]),
		[ t ]
	);



	return (
		<React.Fragment>
			{ waiter ?
				<Waiter />
				:
				<Grid container>
					<Grid item xs={ 12 }>
					<TableComponent
						title={ t( 'partners.profitloss' ) + ' ' + t('partner.commission') }
						data={ data }
						columns={ columns }
						options={ options }
						className={ classes.table }
					/>
					</Grid>
				</Grid>
			}
		</React.Fragment>
	);
}

const options = {
	filterType: 'dropdown',
	selectableRows: 'none',
	elevation: 0
};


const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
	maxHeight: {
		maxHeight: 'calc(100vh - 305px)',
		overflow: 'scroll'
	}
}) );

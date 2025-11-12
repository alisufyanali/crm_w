import React, { useState, useEffect } from 'react';
import {
	Grid,
	Box,
	Typography,
	Table,
	TableBody,
	TableHead,
	TableRow,
	TableCell
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { Waiter, TableWidget, PieComponent } from 'components';
import { prepareDeposits } from 'functions';
import { useRequest } from 'hooks';


export default function DepositCommissions ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState([]),
		[ top, setTop ] = useState( [] ),
		[ waiter, request ] = useRequest ( 'getDepositsCommissions', false, false, true );
		
	useEffect (
		() => {
			request ()
				.then ( ( { error, response: { result } = {} }) => {
					setData ( result );
					var top = result?.sort((a,b) => a.Commission-b.Commission).slice(-10).reverse();
					setTop ( top );
				} );
		},
		[ request ]
	);


	return (
        <React.Fragment>
			{ waiter ?
				<Waiter />
				:
				<Grid container>
					<Grid item xs={ 12 } md={ 9 }>
						<Grid container>
							<Grid item xs={ 12 } md={ 4 }>
								<Box p={ 3 } textAlign="center">
									<Typography variant="h6">Top 10 Deposit Accounts</Typography>
								</Box>
								<Box p={ 2 }>
									<Grid container justifyContent="space-between">
										<Grid item>
											<Typography className={ classes.bold }>{ t('common.account') }</Typography>
										</Grid>
										<Grid item>
											<Typography className={ classes.bold }>{ t('partner.commission') }</Typography>
										</Grid>
									</Grid>
								</Box>
								<TableWidget
									data={ top?.map( ( item ) => {
										return { "name": item.Account, "value": item.Commission.toFixed(2) } 
									}) }
								/>
							</Grid>
							<Grid item xs={ 12 } md={ 8 }>
								<Box p={ 3 } textAlign="center">
									<Typography variant="h6">Top 10 by Commission %</Typography>
								</Box>
								<Box height={ 350 }>
									<PieComponent {...{ rawData: top, preparedData: prepareDeposits( top ), isModified: true }} />
								</Box>
							</Grid>
						</Grid>
					</Grid>
					<Grid item xs={ 12 } md={ 3 }>
						<Box className={ classes.maxHeight }>
							<Table
								size="small"
								stickyHeader={ true }
							>
								<TableHead>
									<TableRow>
										<TableCell>{ t('common.account') }</TableCell>
										<TableCell align="right">{ t('partner.commission') }</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{ data.map( (item) => 
										<TableRow key={ item.Account } hover>
											<TableCell>{ item.Account }</TableCell>
											<TableCell align="right">{ item.Commission.toFixed(2) }</TableCell>
										</TableRow>
									) }
								</TableBody>
							</Table>
						</Box>
					</Grid>
				</Grid>
			}
		</React.Fragment>
    );
}


const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
	maxHeight: {
		maxHeight: 'calc(100vh - 305px)',
		overflow: 'scroll',
		borderLeft: '1px solid ' + theme.colors.border
	}
}) );

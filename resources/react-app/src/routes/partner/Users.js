import React from 'react';
import { TableContainer, Table, TableHead, TableRow, Paper, TableCell, TableBody } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Waiter } from 'components';
import { useParams } from 'react-router-dom';
import { useAutoRequest } from 'hooks';


export default React.memo ( PartnerUsers );

function PartnerUsers ()
{
	const classes = useStyles(),
		{ code } = useParams(),
		[ { result: data = [] }, waiter ] = useAutoRequest ( 'getPromo', [ code ] );


	return (
		<React.Fragment>
			{ !waiter ?
				<TableContainer component={Paper}>
					<Table className={classes.table} aria-label="simple table">
						<TableHead>
							<TableRow>
								<TableCell>Total registred users</TableCell>
								<TableCell>Total deposits</TableCell>
								<TableCell>Total trades</TableCell>
								<TableCell>Total sum</TableCell>
								<TableCell>Total percent</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							<TableRow>
								<TableCell>{ data.users }</TableCell>
								<TableCell>{ data.deposits }</TableCell>
								<TableCell>{ data.trades }</TableCell>
								<TableCell>{ data.sum }</TableCell>
								<TableCell>{ data.percent }</TableCell>
							</TableRow>
						</TableBody>
					</Table>
				</TableContainer>
				:
				<Waiter />
			}
		</React.Fragment>
	)
}

const useStyles = makeStyles ( theme => ({
	padding: {
		padding: theme.spacing ( 2 )
	},
}) );

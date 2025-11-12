import React from 'react';
import {
	Table,
	TableRow,
	TableCell,
	TableBody,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import withStyles from '@mui/styles/withStyles';
import clsx from 'clsx';

export default function TableWidget ( { data, dark = false } )
{
	const classes = useStyles();

	return (
		<Table size="small">
			<TableBody>
				{ data.map( ( row, index ) =>
				<TableRow key={ index } hover>
					<StyledTableCell className={ clsx( classes.noWrap, dark && classes.white ) }>{ row.name }</StyledTableCell>
					<StyledTableCell className={ clsx( classes.bold, dark && classes.white ) } align="right">{ row.value }</StyledTableCell>
				</TableRow>
				)}
			</TableBody>
		</Table>
	);
}


const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
	noWrap: {
		whiteSpace: 'nowrap'
	},
	white: {
		color: theme.colors.white
	}
}) ),
StyledTableCell = withStyles ( theme => ({
	root: {
		borderBottom: 'none',
	},
}) )( TableCell );

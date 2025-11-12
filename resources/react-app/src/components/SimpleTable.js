import React from 'react';
import {
	Table,
	TableRow,
	TableCell,
	TableBody,
	TableHead,
	TableContainer,
	Box
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';

export default function SimpleTable ( { columns, rows } )
{
	const classes = useStyles();

	return (
		<TableContainer component={ Box }>
			<Table>
				<TableHead key="tableHead">
					<TableRow key="header">
						{ Object.values( columns ).map( ( value, index )  =>
							<TableCell key={ value } align={ index !== 0 ? "right" : "left" }>{ value }</TableCell>
						)}
					</TableRow>
				</TableHead>
				<TableBody key="tableBody">
					{ rows.map( ( row, index ) =>
						<TableRow key={ index } hover>
							{ Object.keys( columns ).map( ( key, idx ) => 
								<TableCell key={ key } align={ idx !== 0 ? "right" : "left" } className={ classes.noWrap }>{ typeof(row[ key ]) == 'number' ? row[ key ].toFixed(2) : row[ key ] }</TableCell>
							)}
						</TableRow>
					)}
				</TableBody>
			</Table>
		</TableContainer>
	);
}


const useStyles = makeStyles ( theme => ({
	bold: {
		fontWeight: 'bold'
	},
	noWrap: {
		whiteSpace: 'nowrap'
	}
}) );

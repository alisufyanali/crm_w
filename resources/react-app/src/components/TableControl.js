import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import {
	IconButton,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Typography,
	Paper,
	Box
} from '@mui/material';
import { Link } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';

function Row( props ) {
  const { to, row } = props,
  classes = useStyles();

  const renderLink = React.useMemo(
    () => React.forwardRef((itemProps, ref) => <Link to={to} ref={ref} {...itemProps} />),
    [ to ],
  );

  return (
  	<TableRow className={ classes.row } hover component={ renderLink }>
		<TableCell>{row.id}</TableCell>
		<TableCell>{row.firstname}</TableCell>
		<TableCell>{row.lastname}</TableCell>
		<TableCell>{row.currency.code}</TableCell>
		<TableCell>{row.country}</TableCell>
		<TableCell>{row.leverage?.name}</TableCell>
		<TableCell>{row.whatsapp}</TableCell>
		<TableCell>{row.referred_by}</TableCell>
		<TableCell>{row.status}</TableCell>
	</TableRow>
  );
}


export default function TableControl( { columns, data, options, header } ) {
	const classes = useStyles();

	return (
        <React.Fragment>
			<TableContainer component={ Paper }>
				<Box className={ classes.header }>
					<Box className={ classes.headerSection }>
						<Typography variant="h6" color="primary">{ header }</Typography>
					</Box>
					<IconButton aria-label="add" size="large">
						<AddIcon />
					</IconButton>
				</Box>
				<Table aria-label="collapsible table">
					<TableHead>
						<TableRow>
							{ columns.map((column) => (
								<TableCell component="th" scope="row">{ column.label }</TableCell>
							))}
						</TableRow>
					</TableHead>
					<TableBody>
						{ data.map((row) => (
							<Row to={ '/user/' + row.id } row={ row } />
						))}
					</TableBody>
				</Table>
			</TableContainer>
	</React.Fragment>
    );
}

const useStyles = makeStyles((theme) => ({
	header: {
		display: 'flex',
		justifyContent: 'space-between',
		marginTop: theme.spacing(1),
		marginLeft: theme.spacing(2),
		marginRight: theme.spacing(2)
	},
	headerSection: {
		display: 'flex'
	},
	row: {
		cursor: 'pointer',
		textDecoration: 'none'
	},
	filter: {
		marginLeft: theme.spacing(5),
		marginTop: theme.spacing(0.25),
	},
	button: {
		marginRight: theme.spacing(2)
	}
}));
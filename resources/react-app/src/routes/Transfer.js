import React, { useState } from 'react';
import {
    FormGroup,
    FormControlLabel,
    Checkbox,
    FormControl,
    MenuItem,
    InputLabel,
    Select,
    TextField,
    Button,
    Modal,
    Grid,
    Typography,
} from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { Success } from 'routes';


function getModalStyle() {
	const top = 50;
	const left = 50;

	return {
		top: `${top}%`,
		left: `${left}%`,
		transform: `translate(-${top}%, -${left}%)`,
	};
}


export default function Transfer({ button, accountId }) {
	const classes = useStyles(),
	{ t } = useTranslation(),
	[ account, setAccount ] = useState( accountId ? accountId : 2132687825),
	//[ method, setMethod ] = useState('card'),
	[ checked, setChecked ] = useState(false),
	//[ currency, setCurrency ] = useState('USD'),
	//[ error, setError ] = useState(null),
	//thisAccount = useCallback ( () => setAccount ( "1" ), [] );
	// getModalStyle is not a pure function, we roll the style only on the first render
	[modalStyle] = useState(getModalStyle),
	[open, setOpen] = useState(false);

	const SubmitButton = withStyles((theme) => ({
		root: {
			color: theme.colors.white,
			textTransform: 'none'
		},
	}))(Button);

	const handleOpen = () => {
		setOpen(true);
	};

	const handleClose = () => {
		setOpen(false);
	};

	const body = (
		<div style={modalStyle} className={classes.paper}>
			<div className={classes.formControl}>
				<Typography variant="h6" color="primary">New transfer / convert</Typography>
			</div>
			<Grid container>
				<Grid item xs={6}>
					<FormControl variant="outlined" className={classes.formControl}>
						<InputLabel htmlFor="account">From account</InputLabel>
						<Select
							label="Account"
							value={ account }
							onChange={ ( event ) => setAccount(event.target.value) }
							inputProps={{
							name: 'account',
							id: 'account',
							}}
						>
							<MenuItem value={10025549}>10025549</MenuItem>
							<MenuItem value={2132687825}>2132687825</MenuItem>
						</Select>
					</FormControl>
				</Grid>

				<Grid item xs={6}>
					<FormControl variant="outlined" className={classes.formControl}>
						<InputLabel htmlFor="account">To account</InputLabel>
						<Select
							label="Account"
							value={ account }
							onChange={ ( event ) => setAccount(event.target.value) }
							inputProps={{
							name: 'account',
							id: 'account',
							}}
						>
							<MenuItem value={10025549}>10025549</MenuItem>
							<MenuItem value={2132687825}>2132687825</MenuItem>
						</Select>
					</FormControl>
				</Grid>
				
				<Grid item xs={6}>
					<FormControl variant="outlined" className={classes.formControl}>
						<TextField id="amount" label="Amount" variant="outlined" />
					</FormControl>
				</Grid>
				<Grid item xs={12}>
					<FormControl variant="outlined" className={classes.formControl}>
						<FormGroup row>
							<FormControlLabel
								control={<Checkbox checked={ checked } onChange={ () => setChecked(!checked) } name="agreement" />}
								label="I understand payments from third-party sources will be returned and my account may be closed."
							/>
						</FormGroup>
					</FormControl>
				</Grid>
				<Grid container xs={12} justifyContent="flex-end" className={ classes.submit }>
					<Success button={ <SubmitButton variant="contained" color="secondary" disabled={ !checked ? true : false }>{ t('accounts.deposit') }</SubmitButton> } />
				</Grid>
			</Grid>
		</div>
	);

	return (
			<React.Fragment>
				<div className={ classes.btn } children={ button } onClick={ handleOpen } />
				<Modal
					open={ open }
					onClose={ handleClose }
					aria-labelledby="simple-modal-title"
					aria-describedby="simple-modal-description"
				>
					{  body }
				</Modal>
			</React.Fragment>
	)
}

const useStyles = makeStyles((theme) => ({
	paper: {
		position: 'absolute',
		width: 540,
		backgroundColor: theme.palette.background.paper,
		border: '2px solid #000',
		boxShadow: theme.shadows[5],
		padding: theme.spacing(2),
		'&:focus': {
			outline: 'none'
		}
	},
	submit: {
		alignSelf: 'center'
	},
	flex: {
		display: 'flex',
		marginBottom: theme.spacing(2)
	},
	btn: {
		display: 'inline-block',
	},
	flexEnd: {
		alignSelf: 'flex-end',
		margin: theme.spacing(2)
	},
	column: {
		display: 'flex',
		flexDirection: 'column',
		marginBottom: theme.spacing(2)
	},
	formControl: {
		margin: theme.spacing(2),
	},
	currency: {
		marginLeft: theme.spacing(1),
		alignSelf: 'center'
	}
}));
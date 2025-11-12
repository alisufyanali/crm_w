import React, { useState } from 'react';
import {
    FormGroup,
    FormControlLabel,
    Checkbox,
    FormControl,
    MenuItem,
    TextField,
    Button,
    Modal,
    Grid,
    Typography,
} from '@mui/material';
import { makeStyles, withStyles } from '@mui/styles';
import { ModalBody } from 'components';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';


export default function Deposit({ button, accountId }) {
	const classes = useStyles(),
		{ t } = useTranslation(),
		accounts = useSelector ( st => st.accounts.list ),
		{ settings } = useSelector ( st => st.settings ),
		[ account, setAccount ] = useState( accountId ),
		[ checked, setChecked ] = useState(false),
		[ frame, setFrame ] = useState(false),
		currencies = settings?.forms.currency ?? [],
		currenciesList = currencies.map( item => item.label ).join(", ") ?? '',
		[ currency, setCurrency ] = useState( currencies[0]?.name ?? 'USD'),
		minAmount = settings?.minDeposit?.value ?? '10',
		[ amount, setAmount ] = useState(minAmount),
		//[ error, setError ] = useState(null),
		// getModalStyle is not a pure function, we roll the style only on the first render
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
		setFrame(false);
	};

	const body = (
		<ModalBody
			dense={ !frame }
			noborder={ frame }
		>
		{ !frame ?
			<React.Fragment>
				<Typography variant="h6" color="primary">{ t( 'deposit.header' ) }</Typography>
				<div className={ classes.flex }>
					<Typography variant="h6">
						{ t( 'deposit.subtitle' ) + ' ' + minAmount + ' ' + currenciesList }
					</Typography>
				</div>
				<Grid container spacing={ 2 }>
					<Grid item xs={ 12 } md={ 5 }>
						<TextField
							variant="outlined"
							label={ t( 'common.account' ) }
							value={ account }
							onChange={ ( event ) => setAccount( event.target.value ) }
							select
							fullWidth
							disabled={ accountId ? true : false }
						>
							{ accounts.map (
								({ IsDemo, Id }) => IsDemo ? null : <MenuItem key={ Id } value={ Id }>{ Id }</MenuItem> )
							}
						</TextField>
					</Grid>
					<Grid item xs={ 8 } md={ 4 }>
						<TextField
							id="amount"
							label={ t( 'common.amount' ) }
							variant="outlined"
							value={ amount }
							onChange={ ( event ) => setAmount( event.target.value ) }
						/>
					</Grid>
					<Grid item xs={ 4 } md={ 3 }>
						<TextField
							variant="outlined"
							label={ t( 'common.currency' ) }
							value={ currency }
							onChange={ ( event ) => setCurrency( event.target.value ) }
							select
							fullWidth
						>
							{ currencies.map( ( currency ) => 
									<MenuItem
										key={ currency.value } 
										value={ currency.label }
									>
										{ currency.label }
									</MenuItem>
								)
							}
						</TextField>
					</Grid>
					<Grid item xs={12}>
						<FormControl variant="outlined">
							<FormGroup row>
								<FormControlLabel
									control={<Checkbox checked={ checked } onChange={ () => setChecked(!checked) } name="agreement" />}
									label={ t( 'deposit.terms' ) }
								/>
							</FormGroup>
						</FormControl>
					</Grid>
				</Grid>
				<Grid container justifyContent="flex-end" className={ classes.submit }>
					<SubmitButton onClick={ () => setFrame(true) } variant="contained" color="secondary" disabled={ !checked ? true : false }>{ t( 'deposit.action' ) }</SubmitButton>
				</Grid>
			</React.Fragment>
			:
			<iframe src={ settings.psp.value + '/pay?account=' + account + '&amount=' + amount + '&id=' + settings.psp_id.value } title="Payment" width="400" height="600" frameBorder="0">{ t( 'error.browser' ) }</iframe>
		}
		</ModalBody>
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

const useStyles = makeStyles ( theme => ({
	submit: {
		alignSelf: 'center'
	},
	flex: {
		display: 'flex',
		marginBottom: theme.spacing ( 2 )
	},
	currency: {
		marginLeft: theme.spacing ( 1 ),
		alignSelf: 'center'
	},
}) );
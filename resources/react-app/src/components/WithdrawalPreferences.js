import React, { useCallback, useState } from 'react';
import { Typography, Grid, Divider } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { Formik, Form, Field } from 'formik';
import {
	FormikTextField,
	Waiter,
	ColorButton,
	Icon
} from 'components';
import { useRequest, useModal } from 'hooks';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import actions from 'actions';
import clsx from 'clsx';

const inputProps = { type: 'text', variant: 'outlined', size: 'small' },
	GridFormikTextField = ({ xs, sm, md, lg, ...rest }) => (
		<Grid item {...{ xs, sm, md, lg }}>
			<FormikTextField { ...inputProps } { ...rest } />
		</Grid>
	),
	userFields = [
		'bank_account',
		'swift',
		'iban',
		'neteller',
		'skrill',
	],
	getUserValues = values => userFields.reduce (
		( res, field ) => res[ field ] ? res : ({ ...res, [ field ]: '' }),
		values || {}
	);


export default React.memo ( WithdrawalPreferences );

function WithdrawalPreferences ()
{
	const classes = useStyles(),
		dispatch = useDispatch(),
		{ t } = useTranslation(),
		profile = useSelector ( st => getUserValues ( st.user ) ),
		[ uploadSkrill, setUploadSkrill ] = useState( false ),
		[ uploadNeteller, setUploadNeteller ] = useState( false ),
		onNetellerUpload = useCallback (
			() => setUploadNeteller( true ),
			[]
		),
		onSkrillUpload = useCallback (
			() => setUploadSkrill( true ),
			[]
		),
		[ editSettingsWaiter, editSettings ] = useRequest ( 'editSettings', false, false, true ),
		[ openUploadNetellerModal ] = useModal ( 'upload', { type: 'passport', message: 'Please upload a screenshot showing account ownership', onUpload: onNetellerUpload } ),
		[ openUploadSkrillModal ] = useModal ( 'upload', { type: 'passport', message: 'Please upload a screenshot showing account ownership', onUpload: onSkrillUpload } ),
		onSubmit = useCallback (
			( values, { setErrors } ) => {
				editSettings ( values )
					.then ( ({ error, response: { result: { message } = {} } = {} }) => {
						if ( error )
						{
							if ( error.errors ) setErrors ( error.errors );
						}
						else if ( message )
						{
							dispatch (
								actions.openModal (
									'alert',
									{ icon: 'trophy', message }
								)
							);
						}
					} );
			},
			[ editSettings, dispatch ]
		);

	return (
        <Formik
			enableReinitialize
			initialValues={ profile }
			onSubmit={ onSubmit }
		>
		{ !editSettingsWaiter ?
			<Form>
				<Typography className={ classes.marginBottom } variant="h6" color="primary">{ t( 'withdrawalPreferences.header' ) }</Typography>
				
				<Grid container spacing={ 2 }>
					<Grid item xs={ 12 } md={ 4 }>
						<Typography className={ clsx ( classes.bold, classes.marginBottom ) } variant="h6">{ t( 'withdrawalPreferences.bankAccountInfo' ) }</Typography>
						<Grid container className={ clsx ( classes.flex, classes.marginBottom ) }>
							<Grid item xs={ 6 } container alignItems="center">
								<Typography className={ clsx ( classes.centerText ) } variant="body1">{ t( 'withdrawalPreferences.bankAccount' ) }</Typography>
							</Grid>
							<Field
								component={ GridFormikTextField }
								xs={ 6 }
								name="bank_account"
								label={ t( 'withdrawalPreferences.account' ) }
								type="text"
								variant="outlined"
								size="small"
								fullWidth
							/>
						</Grid>
						<Grid container className={ clsx ( classes.flex, classes.marginBottom ) }>
							<Grid item xs={ 6 } container alignItems="center">
								<Typography className={ clsx ( classes.centerText ) } variant="body1">{ t( 'withdrawalPreferences.swiftCode' ) }</Typography>
							</Grid>
							<Field
								component={ GridFormikTextField }
								xs={ 6 }
								name="swift"
								label={ t( 'withdrawalPreferences.swiftNotice' ) }
								type="text"
								variant="outlined"
								size="small"
								fullWidth
							/>
						</Grid>
						<Grid container className={ clsx ( classes.flex, classes.marginBottom ) }>
							<Grid item xs={ 6 } container alignItems="center">
								<Typography className={ classes.centerText } variant="body1">{ t( 'withdrawalPreferences.bankNumber' ) }</Typography>
							</Grid>
							<Field
								component={ GridFormikTextField }
								xs={ 6 }
								name="iban"
								label={ t( 'withdrawalPreferences.ibanNotice' ) }
								type="text"
								variant="outlined"
								size="small"
								fullWidth
							/>
						</Grid>
					</Grid>
					<Grid item className={ classes.divider } xs={ false } md={ 2 }>
						<Divider orientation="vertical"/>
					</Grid>
					<Grid item xs={ 4 }>
						<Typography className={ clsx ( classes.bold, classes.marginBottom ) } variant="h6">{ t( 'withdrawalPreferences.digitalWallets' ) }</Typography>
						<Grid container alignItems="center" justifyContent="space-between" className={ classes.flex }>
							<Grid item xs={ 3 }>
								<Icon className={ classes.icon } icon="neteller" size={ 90 } />
							</Grid>
							<Field
								component={ GridFormikTextField }
								xs={ 6 }
								name="neteller"
								label={ t( 'withdrawalPreferences.neteller' ) }
								type="email"
								variant="outlined"
								size="small"
								fullWidth
							/>
							<Grid item xs={ 3 } className={ classes.right }>
								<ColorButton
									startIcon={ uploadNeteller ? <CheckCircleIcon /> : null }
									color={ uploadNeteller ? 'secondary' : 'primary' }
									onClick={ !uploadNeteller ? openUploadNetellerModal : null }
									variant="contained"
								>
									{ uploadNeteller ? t('status.pending') :  t('common.verify') }
								</ColorButton>
							</Grid>
						</Grid>
						<Divider className={ classes.divider } />
						<Grid container alignItems="center" justifyContent="space-between" className={ classes.flex }>
							<Grid item xs={ 3 }>
								<Icon className={ classes.icon } icon="skrill" size={ 80 } />
							</Grid>
							<Field
								component={ GridFormikTextField }
								xs={ 6 }
								name="skrill"
								label={ t( 'withdrawalPreferences.skrill' ) }
								type="email"
								variant="outlined"
								size="small"
								fullWidth
							/>
							<Grid item xs={ 3 } className={ classes.right }>
								<ColorButton
									startIcon={ uploadSkrill ? <CheckCircleIcon /> : null }
									color={ uploadSkrill ? 'secondary' : 'primary' }
									onClick={ !uploadSkrill ? openUploadSkrillModal : null }
									variant="contained"
								>
									{ uploadSkrill ? t('status.pending') :  t('common.verify') }
								</ColorButton>
							</Grid>
						</Grid>
					</Grid>

					<Field
						component={ GridFormikTextField }
						xs={ 8 }
						name="neteller"
						label={ t( 'withdrawalPreferences.neteller' ) }
						type="email"
						variant="outlined"
						size="small"
						fullWidth
					/>
					<Grid item xs={ 2 }>
						<div className={ classes.end }>
							<ColorButton type="submit" variant="contained">{ t( 'common.verify' ) }</ColorButton>
						</div>
					</Grid>
				</Grid>
				<Grid container className={ classes.marginTop }>
					<Grid item xs={ 10 }>
						<div className={ clsx( classes.marginTop, classes.end ) }>
							<ColorButton type="submit" color="secondary" variant="contained">{ t( 'common.save' ) }</ColorButton>
						</div>
					</Grid>
				</Grid>
			</Form>
			:
			<Waiter />
		}
		</Formik>
    );
}


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0
	},
	flex: {
		display: 'flex',
		justifyContent: 'space-between'
	},
	divider: {
		display: 'flex',
		justifyContent: 'center',
		alignContent: 'center'
	},
	marginTop: {
		marginTop: theme.spacing ( 2 )
	},
	marginBottom: {
		marginBottom: theme.spacing ( 2 )
	},
	bold: {
		fontWeight: 500
	},
	end: {
		display: 'flex',
		alignSelf: 'flex-end',
		justifyContent: 'flex-end'
	},
	centerText: {
		justifySelf: 'center'
	},
	right: {
		display: 'flex',
		justifyContent: 'flex-end'
	}
}) );

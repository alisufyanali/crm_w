import React, { useMemo, useCallback, useState } from 'react';
import { Formik, Form, Field } from 'formik';
import {
    Modal,
    Grid,
    Typography,
    Checkbox,
    FormGroup,
    FormControlLabel,
    InputAdornment
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ModalBody, FormikTextField, FormikSubmitButton, FormikAutocomplete, Waiter} from 'components';
import { useRequest, useAutoRequest, useOptions, useTitle, useLabel } from 'hooks';
import { useTranslation } from 'react-i18next';
const SelectProps = { multiple: true },
	defaultArr = [],
	extractSelectValue = ( model ) => model ? model.id : undefined,
	extractMultipleValue = value => ( value || [] ).map ( ({ id }) => id );


export default React.memo ( SchemaModal );

function SchemaModal ({ open, resource, schema = {}, values = {}, data, setData, onClose, refresh, openAnotherModal })
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		inputs = useMemo (
			() => ( schema?.inputs || [] ).map ( input => typeof input === 'string' ? { name: input } : input ),
			[ schema ]
		),
		subresource = (resource?.match(/\//g) || []).length > 1,
		subresourceName = resource?.split('/').at(-1),
		initialValues = useMemo (
			() => inputs.reduce (
				( res, { name, type, select, multiple, extractValue = multiple ? extractMultipleValue : select ? extractSelectValue : undefined } ) => ({
					...res,
					[ name ]: extractValue ? extractValue ( values[ name ] ) : ( values[ name ] || ( type === 'number' ? 0 : '' ) )
				}),
				{}
			),
			[ inputs, values ]
		),
		target = useMemo (
			() => inputs.map ( ({ name, required }) => required !== false ? name : null ).filter( ( name ) => name !== null),
			[ inputs ]
		),
		[ waiter, request ] = useRequest ( 'resource', false, false, true ),
		{ id } = values,
		onSubmit = useCallback (
			( values, { setErrors } ) => request ( resource, id ? 'patch' : 'post', values )
				.then ( ({ error, response: { result: { message, item } = {} } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						const newData = data.slice(),
						index = newData.findIndex ( ({ id }) => id === item.id );
						if (index === -1) {
							newData.push(item);
						} else {
							newData[ index ] = item;
						}
						setData( newData );

						onClose();

						openAnotherModal (
							'alert',
							{ icon: resource === 'wallet' ? 'wallet' : 'trophy', message }
						);

						if( resource === 'accounts' || resource === 'leads' ) refresh();
					}
				} ),
			[ id, resource, data, setData, onClose, request, openAnotherModal, refresh ]
		);

	return (
        <Modal {...{ open, onClose }}>
			<ModalBody className={ classes.modal }>
				<Typography className={ classes.marginBottom } variant="h6">{ id ? 'Edit ' : 'New ' } { useTitle( subresource ? subresourceName : resource?.split('?')[0] ) }</Typography>
				<Formik
					{...{ initialValues }}
					{...{ onSubmit }}
				>
					{({ setFieldValue, values }) => {
						return (
						<Form>
							<Grid container spacing={ 3 }>
								{ inputs.map ( options =>
									options.type !== 'hidden' &&
										<Grid key={ options.name } item xs={ options.xs ?? 6 } md={ options.md ?? options.xs ?? 6 }/* type === 'checkboxNumeric' || options.type ===  'checkboxTitle' || options.type === 'textarea' ? 12 : 6*/>
										{ options.select ?
											options.search ?
												<AutoCompleter { ...{ ...options, setFieldValue, values } } />
												:
												<Select { ...options } />
											:
											<Input { ...options } />
										}
										</Grid>
								) }
							</Grid>
							<Grid container justifyContent="flex-end">
								<FormikSubmitButton className={ classes.marginTop } color="secondary" {...{ target }}>
									{ t('common.submit') }
								</FormikSubmitButton>
							</Grid>
						</Form>
					)}}
				</Formik>
				{ waiter &&
					<Waiter />
				}
			</ModalBody>
		</Modal>
    );
}


const useStyles = makeStyles ( theme => ({
	modal: {
		textAlign: 'left'
	},
	marginTop: {
		marginTop: theme.spacing( 2 )
	},
	marginBottom: {
		marginBottom: theme.spacing( 3 )
	}
}) );

const CheckBoxInput = React.memo(
	function CheckBoxInput({ name, label, type })
	{
		const [ active, setActive ] = useState( name !== 0 );

		return type !== 'checkboxTitle' ?
			<Grid container spacing={ 3 }>
				<Grid item xs={ 6 }>
					<FormGroup>
						<FormControlLabel
							control={
								<Checkbox
									checked={ active }
									onChange={ () => setActive(!active) }
									name={ name }
								/>
							}
							label={ label }
						/>
					</FormGroup>
				</Grid>
				{ active && <Grid item xs={ 6 }>
					<Field
						variant="outlined"
						size="small"
						fullWidth
						component={ FormikTextField }
						label={ label }
						InputProps={{
							endAdornment: <InputAdornment position="end">%</InputAdornment>,
						  }}
						{...{ name, type: 'numeric' }}
					/>
				</Grid>
				}
			</Grid>
			:
			<Grid container spacing={ 3 }>
				<Grid item xs={ 6 }>
					<FormGroup>
						<FormControlLabel
							control={
								<Checkbox
									checked={ active }
									onChange={ () => {
										var deposit = document.getElementsByName('deposit')[0];
										var volume = document.getElementsByName('volume')[0];
										deposit.parentElement.parentElement.style = active ? 'display:none' : 'display:block';
										volume.parentElement.parentElement.style = active ? 'display:none' : 'display:block';
										
										setActive(!active);
									}}
									name={ name + 'check' }
								/>
							}
							label={ label }
						/>
					</FormGroup>
				</Grid>
				{ active && <Grid item xs={ 6 }>
					<Field
						variant="outlined"
						size="small"
						fullWidth
						component={ FormikTextField }
						label={ label }
						InputProps={{
							endAdornment: <InputAdornment position="end">{name === 'commission' ? '$' : '%' }</InputAdornment>,
						  }}
						{...{ name, type: 'numeric' }}
					/>
				</Grid>
				}
			</Grid>
		
	}
);

const Input = React.memo (
	function Input ({ name, label, type = 'text', required, multiline = false, maxRows })
	{
		const customLabel = useLabel ( label, name ),
			{ t } = useTranslation();

		return (
			(type !== 'checkboxNumeric' && type !== 'checkboxTitle') ?
			<Field
				variant="outlined"
				size="small"
				fullWidth
				multiline={ multiline }
				maxRows={ maxRows }
				required={ required }
				component={ FormikTextField }
				label={ customLabel }
				InputProps={ name === 'volume' ? {
					endAdornment: <InputAdornment position="end">{ t('common.lots') }</InputAdornment>,
				} : type === 'password' ? { autoComplete: 'on' } : null }
				{...{ name, type }}
			/>
			:
			<CheckBoxInput
				label={ customLabel }
				{...{ name, type, required }}
			/>
		);
	}
);

const Select = React.memo (
	function Select ({ name, label, multiple, resource, select, search, required, ...rest })
	{
		const [ response ] = useAutoRequest ( 'resource', resource || name ),
			options = useOptions (
				response?.result || defaultArr,
				select[ 0 ] || 'name',
				select[ 1 ] || 'id'
			);

		return (
			<Field
				select={ search ? false : select }
				variant="outlined"
				size="small"
				fullWidth
				required={ required }
				component={ FormikTextField }
				label={ useLabel ( label, name ) }
				SelectProps={ multiple ? SelectProps : undefined }
				{...{ name }}
			>
				{ options }
			</Field>
		);
	}
);

const AutoCompleter = React.memo (
	function AutoCompleter ({ name, label, resource, select, required, values, setFieldValue, ...rest })
	{
		const [ response ] = useAutoRequest ( 'resource', resource || name ),
			customLabel = useLabel ( label, name ),
			options = response?.result?.map( ( { id, name } ) => ({ id, name }) ) || [];

		return (
			<React.Fragment>
				{ options.length > 0 ?
					<Field
						variant="outlined"
						size="small"
						required={ required }
						component={ FormikAutocomplete }
						label={ customLabel }
						options={ options }
						isOptionEqualToValue={(option, value) => option.id === value}
						getOptionLabel={ ( option ) => option.name ?? options.filter( option => option.id === values[name] )[0]?.name }
						{...{ name }}

					/>
					:
					<Waiter />
				}
			</React.Fragment>
		);
	}
);
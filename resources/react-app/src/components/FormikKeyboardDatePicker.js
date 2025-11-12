import React from 'react';
import { DesktopDatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { getFormikFieldErrorProps } from 'functions';
import { TextField } from '@mui/material';
import { format, parse } from 'date-fns';


export default React.memo ( FormikKeyboardDatePicker );

function FormikKeyboardDatePicker ({ form, field, inputVariant, KeyboardButtonProps, disabled, ...rest })
{
	return (
		<LocalizationProvider dateAdapter={AdapterDateFns}>
			<DesktopDatePicker
				{ ...getFormikFieldErrorProps ( form, field ) }
				renderInput={ (field) => <TextField {...field} {...disabled} { ...rest } />}
				inputFormat={ 'dd-MM-yyyy' }
				mask="__-__-____"
				value={ parse(field.value,'dd-MM-yyyy', new Date() ) }
				disabled={ disabled }
				size="small"
				onChange={
					(value) => 
						form.setFieldValue (
							field.name,
							format ( value, 'dd-MM-yyyy' )
						)
					}
			/>
		</LocalizationProvider>
	);
}

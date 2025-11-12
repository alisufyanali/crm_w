import React from 'react';
import TextField from '@mui/material/TextField';
import { getFormikFieldErrorProps } from 'functions';


export default React.memo ( FormikTextField );

function FormikTextField ({ form, field, ...rest })
{
	return (
		<TextField
			{ ...getFormikFieldErrorProps ( form, field ) }
			{ ...field }
			{ ...rest }
		/>
	);
}

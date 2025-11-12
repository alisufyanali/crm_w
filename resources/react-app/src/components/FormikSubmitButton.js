import React from 'react';
import { ColorButton } from 'components';
import { useFormikContext } from 'formik';

const check = val => Array.isArray ( val ) ? !val.length : !val && val !== 0;


export default React.memo ( FormikSubmitButton );

function FormikSubmitButton ({ target = false, title = 'Send request', ...rest })
{
	const { values } = useFormikContext(),
		disabled = !!( target !== false && [].concat ( target ).filter ( name => check ( values[ name ] ) ).length );

	return (
		<ColorButton
			variant="contained"
			color="primary"
			type="submit"
			{ ...rest }
			{...{ disabled }}
		/>
	);
}

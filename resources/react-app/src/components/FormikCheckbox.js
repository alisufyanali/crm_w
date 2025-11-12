import React from 'react';
import Checkbox from '@mui/material/Checkbox';


export default React.memo ( FormikCheckbox );

function FormikCheckbox ({ form, field, ...rest })
{
	return (
		<Checkbox
			type="checkbox"
			checked={ !!field.value }
			{ ...field }
			{ ...rest }
		/>
	);
}

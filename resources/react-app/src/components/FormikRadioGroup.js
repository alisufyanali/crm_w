import React from 'react';
import { RadioGroup, FormControlLabel, Radio } from '@mui/material';


export default React.memo ( FormikRadioGroup );

function FormikRadioGroup ({ form, field, options, color, formControlLabelProps, ...rest })
{
	return (
		<RadioGroup { ...field } { ...rest }>
			{ options.map (
				({ label, value }) => (
					<FormControlLabel
						key={ value }
						control={ <Radio {...{ color }} /> }
						{ ...formControlLabelProps }
						{...{ label, value } }
					/>
				)
			) }
		</RadioGroup>
	);
}

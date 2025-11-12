import React from 'react';
import {
    Autocomplete,
    TextField,
} from '@mui/material';
import { fieldToTextField } from "formik-mui";


export default React.memo ( FormikAutocomplete );

function FormikAutocomplete ({ textFieldProps, ...props }) {
    const {
      form: { setTouched, setFieldValue }
    } = props;
    const { error, helperText, ...field } = fieldToTextField(props);
    const { name } = field;
  
    return (
      <Autocomplete
        {...field}
        {...props}
        onChange={(_, data) => {
            if( data ) setFieldValue(name, data.id);
        }}
        onBlur={() => setTouched({ [name]: true })}
        renderInput={props => (
          <TextField
            {...props}
            {...textFieldProps}
            helperText={helperText}
            error={error}
          />
        )}
      />
    );
  };
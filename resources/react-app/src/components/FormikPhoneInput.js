import React, { forwardRef } from 'react';
import TextField from '@mui/material/TextField';

function phoneInput ( { value, onChange, onKeyDown, onFocus, onBlur, ...rest }, ref) {
    return (
      <TextField
        inputRef={ ref }
        inputProps={{
          value: value,
          onChange: onChange,
          onFocus: onFocus,
          onBlur: onBlur
        }}
        {...rest}
      />
    );
}

export default forwardRef(phoneInput);
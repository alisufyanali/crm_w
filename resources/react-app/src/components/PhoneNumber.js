import React from 'react';
import MuiPhoneNumber from 'material-ui-phone-number-2';


function PhoneNumber({ form, field, defaultCountry, countries, ...other })
{
    return (
      <MuiPhoneNumber
          defaultCountry={ defaultCountry ?? 'us' }
          onlyCountries={ countries }
          preferredCountries={ [ defaultCountry ] }
          name={ field.name }
          value={ field.value.toString() }
          onChange={e => form.setFieldValue('phone', e)}
          {...other}
        /*  
          label={ label }
          onChange={e => form.setFieldValue('phone', e)}
          variant='outlined'
          size={ size }*/
        />
    )
}

export default PhoneNumber;
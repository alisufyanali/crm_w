import React, { useCallback, useMemo } from 'react';
import { Field, useField } from 'formik';
import { FormikTextField } from 'components';
import { useOptions } from 'hooks';

const SelectProps = { multiple: false };


export default React.memo ( DefaultColumnFilter );

function DefaultColumnFilter ({ column: { id, Header, preFilteredRows } })
{
	const optionsData = useOptionsData ( id, preFilteredRows );

	return (
		<Field
			select
			fullWidth
			variant="outlined"
			size="small"
			name={ id }
			label={ Header }
			component={ FormikTextField }
			disabled={ optionsData.length === 1 }
			onChange={ useHandleChange ( id ) }
			{...{ SelectProps }}
		>
			{ useOptions ( optionsData ) }
		</Field>
	);
}

function useHandleChange ( id )
{
	const [{ onChange }] = useField ( id );

	return useCallback (
		( e, { props } ) => {
			let resValue;

			var { value } = e.target;
			if (!(value instanceof Array)) {
				value = [ value ];
			}

			if ( props.value === '__ALL__' )
			{
				if ( value.length === 1 && value[ 0 ] === '__ALL__' ) resValue = [ '__ALL__' ];
				else resValue = [ '__ALL__' ];
			}
			else if ( value.includes ( '__ALL__' ) ) resValue = value.filter ( v => v !== '__ALL__' );
			else resValue = value;

			onChange ({ ...e, target: { ...e.target, value: resValue } });
		},
		[ onChange ]
	);
}


function useOptionsData ( id, preFilteredRows )
{
	return useMemo (
		() => {
			const ids = new Set(),
				res = [{ label: 'All', value: '__ALL__' }];

			preFilteredRows.forEach ( row => handleValue ( row.values[ id ] ) );

			return res;

			function handleValue ( value )
			{
				const type = typeof value;

				if ( type !== 'number' && !value ) return;

				if ( Array.isArray ( value ) ) return value.forEach ( handleValue );

				if ( type === 'object' )
				{
					if ( !ids.has ( value.id ) && value.name )
					{
						res.push ({ label: value.name, value: value.id });
						ids.add ( value.id );
					}
				}
				else if ( !ids.has ( value ) )
				{
					res.push ({ value, label: value });
					ids.add ( value );
				}
			}
		},
		[ id, preFilteredRows ]
	);
}

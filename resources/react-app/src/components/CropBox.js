import 'react-image-crop/dist/ReactCrop.css';
import React, { useState, useCallback } from 'react';
import ReactCrop from 'react-image-crop';
import { FormHelperText } from '@mui/material';

const initialCrop = { aspect: 1 };


export default React.memo ( CropBox )

function CropBox ({ src, error, setCrop: setCropCallback, onImageLoaded: onImageLoadedCallback, ...rest })
{
	const [ crop, setCrop ] = useState(),
		onChange = useCallback (
			crop => {
				setCrop ( crop );

				if ( setCropCallback ) setCropCallback ( crop );
			},
			[ setCropCallback ]
		),
		onImageLoaded = useCallback (
			image => {
				if ( onImageLoadedCallback ) onImageLoadedCallback ( image.currentTarget );

				const { height, width } = image.currentTarget,
					min = Math.min ( height, width );

				onChange ({
					unit: 'px',
					...initialCrop,
					width: min,
					height: min,
					x: ( width - min ) / 2,
					y: ( height - min ) / 2
				});

				return false;
			},
			[ onChange, onImageLoadedCallback ]
		);

	return (
		<ReactCrop
			onChange={ onChange }
			crop={ crop }
			{ ...initialCrop }
			{ ...rest }
		>
			<img src={ src } alt={ 'Preview' } onLoad={ onImageLoaded } />
			{ !!error &&
				<FormHelperText error>{ error }</FormHelperText>
			}
		</ReactCrop>
	);
}

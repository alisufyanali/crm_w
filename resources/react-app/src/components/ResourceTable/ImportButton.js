import React from 'react';
import { Button } from '@mui/material';
import { GetApp } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';


export default function ImportButton ( props )
{
	const { t } = useTranslation();

	return (
        <Button endIcon={<GetApp />} { ...props }>
		{ t( 'common.import' ) }
		</Button>
    );
}

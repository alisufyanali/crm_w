import React from 'react';
import { Button } from '@mui/material';
import { Close } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';


export default function GraveyardButton ( { deleted, ...props } )
{
	const { t } = useTranslation();

	return (
        <Button endIcon={ deleted && <Close /> } { ...props }>
		    { deleted ? t( 'common.hideGraveyard' ) : t( 'common.graveyard' ) }
		</Button>
    );
}

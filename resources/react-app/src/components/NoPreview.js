import React from 'react';
import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Icon } from 'components';


export default React.memo ( NoPreview );

function NoPreview ()
{
	const { t } = useTranslation();

	return <div>
		<Icon icon="paper" size={ 80 } />
		<Typography>{ t( 'common.noPreview' ) }</Typography>
	</div>;
}

import React from 'react';
import { Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';


export default function EmptyTable ()
{
	const { t } = useTranslation();

	return (
		<Grid sx={{ height: 200 }} container justifyContent="center" alignItems="center">
			<Grid item>
				<Typography variant="h6">{ t('error.empty') }</Typography>
			</Grid>
		</Grid>
    );
}

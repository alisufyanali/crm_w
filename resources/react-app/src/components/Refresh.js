import React from 'react';
import { Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import makeStyles from '@mui/styles/makeStyles';


export default React.memo ( Refresh );

function Refresh ({ error, refresh })
{
	const classes = useStyles(),
		{ t } = useTranslation();

	return (
		<div className={ classes.container }>
			<Typography align="center" color="error" paragraph>{ error }</Typography>
			<Button variant="contained" color="primary" onClick={ refresh }>
				{ t('common.refresh') }
			</Button>
		</div>
	);
};


const useStyles = makeStyles ({
	container: {
		flex: 1,
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		justifyContent: 'center'
	}
});

import React from 'react';
import { Typography, Paper, Button, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import withStyles from '@mui/styles/withStyles';
import clsx from 'clsx';
import { Icon } from 'components';
import { useTranslation } from 'react-i18next';

const ShareButton = withStyles ( theme => ({
	root: {
		color: theme.colors.white,
		borderColor: theme.colors.white,
		textTransform: 'none',
		fontWeight: 300
	}
}) )( Button );


export default React.memo ( Article );

function Article ( { hidden, setHidden } )
{
	const classes = useStyles (),
		{ t } = useTranslation();
		
	return (
		<Paper className={ clsx( classes.alert, hidden && classes.hiddenAlert ) } color="secondary">
			<Grid container spacing={ 2 } justifyContent="space-between" alignItems="center">
				<Grid item xs={ 10 } container>
					<Grid item container>
						<Icon className={ classes.promoIcon } icon="hello" size={ 48 } />
						<Grid item>
							<Typography variant="h5" className={ clsx( classes.promo, classes.bold ) }>
								{ t('article.welcome') }
							</Typography>
							<Typography variant="body2" className={ classes.promo }>
								{ t('article.message') }
							</Typography>
						</Grid>
					</Grid>
				</Grid>
				<Grid item xs={ 2 } align="right">
					<ShareButton variant="outlined" onClick={ () => setHidden( !hidden ) }>
						{ t('article.dismiss') }
					</ShareButton>
				</Grid>
			</Grid>
		</Paper>
	);
}


const useStyles = makeStyles ( theme => ({
	promo: {
		color: theme.colors.white,
		fontWeight: 300,
		marginLeft: theme.spacing(2)
	},
	promoIcon: {
		fill: theme.colors.white
	},
	alert: {
		zIndex: 1,
		paddingTop: theme.spacing(1),
		paddingBottom: theme.spacing(1),
		paddingLeft: theme.spacing(2),
		paddingRight: theme.spacing(2),
		marginBottom: theme.spacing(2),
		color: theme.colors.white,
		background: theme.components.article,
		transition: 'all .3s linear, opacity .3s linear',
	},
	hiddenAlert: {
		zIndex: 'auto',
		height: 0,
		paddingTop: 0,
		paddingBottom: 0,
		opacity: 0
	},
	bold: {
		fontWeight: 600,
	}
}) );

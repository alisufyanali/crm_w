import React from 'react';
import { Typography, Paper, Button, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import withStyles from '@mui/styles/withStyles';
import { Icon } from 'components';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const ShareButton = withStyles ( theme => ({
	root: {
		color: theme.colors.white,
		borderColor: theme.colors.white,
		textTransform: 'none',
		fontWeight: 300
	}
}) )( Button );


export default React.memo ( Promo );

function Promo ()
{
	const classes = useStyles (),
		{ t } = useTranslation();

		
	return (
		<Grid container>
			<Grid item xs={ 12 }>
				<Paper className={ classes.promoBox } color="primary">
					<div className={ classes.windowHeader }>
						<div className={ classes.windowHeader }>
							<Icon className={ classes.promoIcon } icon="promo" size={ 48 } />
							<Typography variant="h5" className={ classes.promo }>
								{ t( 'promo.message' ) }
							</Typography>
						</div>
						<Link className={ classes.link } to="/partner">
							<ShareButton variant="outlined">
								{ t( 'promo.action' ) }
							</ShareButton>
						</Link>
					</div>
				</Paper>
			</Grid>
		</Grid>
	);
}


const useStyles = makeStyles ( theme => ({
	paper: {
		borderColor: '#DDDDDD',
	},
	card: {
		padding: theme.spacing(3),
		textAlign: 'center'
	},
	promo: {
		color: theme.colors.white,
		fontWeight: 300,
		marginLeft: theme.spacing(2)
	},
	promoBox: {
		marginTop: theme.spacing(2),
		padding: theme.spacing(2),
		color: theme.colors.white,
		background: theme.components.promo
	},
	promoIcon: {
		fill: theme.colors.white
	},
	alertHeader: {
		padding: theme.spacing(2),
		color: theme.colors.white,
		background: theme.palette.secondary.main
	},
	alert: {
		zIndex: 1,
		maxHeight: 100,
		marginBottom: theme.spacing(1),
		transition: 'max-height .3s linear, opacity .3s linear'
	},
	hiddenAlert: {
		maxHeight: 0,
		opacity: 0,
	},
	news: {
		height: 292
	},
	window: {
		paddingTop: theme.spacing(1),
		paddingLeft: theme.spacing(2),
		paddingRight: theme.spacing(2),
		minHeight: 315
	},
	windowHeader: {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center'
	},
	link: {
		textDecoration: 'none'
	}
}) );

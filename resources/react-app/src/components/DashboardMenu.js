import React from 'react';
import { Typography, Paper, Grid, Card, CardActionArea } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Icon } from 'components';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';


export default React.memo ( DashboardMenu );

function DashboardMenu ()
{
	const classes = useStyles (),
		{ t } = useTranslation();

		
	return (
		<Grid container spacing={3}>
			<Grid item xs={ 12 } sm={ 6 } md={ 3 }>
				<Card>
					<CardActionArea>
						<Link to="/accounts" className={ classes.link }>
							<Paper className={ classes.card }>
								<Icon icon="accounts" color="primary" size={ 100 } />
								<Typography variant="h6" color="primary" className={ classes.box }>
									{ t('menu.accounts') }
								</Typography>
							</Paper>
						</Link>
					</CardActionArea>
				</Card>
			</Grid>
			<Grid item xs={ 12 } sm={ 6 } md={ 3 }>
				<Card>
					<CardActionArea>
						<Link to="/accounts" className={ classes.link }>
							<Paper className={ classes.card }>
								<Icon icon="history" color="primary" size={ 100 } />
								<Typography variant="h6" color="primary" className={ classes.box }>
									{ t('menu.history') }
								</Typography>
							</Paper>
						</Link>
					</CardActionArea>
				</Card>
			</Grid>
			<Grid item xs={ 12 } sm={ 6 } md={ 3 }>
				<Card>
					<CardActionArea>
						<Link to="/accounts" className={ classes.link }>
							<Paper className={ classes.card }>
								<Icon icon="depositCircle" color="primary" size={ 100 } />
								<Typography variant="h6" color="primary" className={ classes.box }>
									{ t( 'menu.deposits' ) }
								</Typography>
							</Paper>
						</Link>
					</CardActionArea>
				</Card>
			</Grid>
			<Grid item xs={ 12 } sm={ 6 } md={ 3 }>
				<Card>
					<CardActionArea>
						<Link to="/accounts" className={ classes.link }>
							<Paper className={ classes.card }>
								<Icon icon="withdrawalCircle" color="primary" size={ 100 } />
								<Typography className={ classes.box } variant="h6" color="primary">
									{ t( 'menu.withdrawals' ) }
								</Typography>
							</Paper>
						</Link>
					</CardActionArea>
				</Card>
			</Grid>
		</Grid>
	);
}


const useStyles = makeStyles ( theme => ({
	paper: {
		borderColor: '#DDDDDD',
	},
	card: {
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
		height: 196
	},
	link: {
		textDecoration: 'none'
	}
}) );

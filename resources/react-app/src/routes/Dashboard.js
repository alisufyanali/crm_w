import React, { useState } from 'react';
import { Container, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { Article, Promo, Activity, TradingViewWidget } from 'components';


export default function Dashboard ()
{
	const classes = useStyles(),
		[ hidden, setHidden ] = useState(false);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Article {...{ hidden, setHidden } } />
			<Grid container spacing={ 2 } columnSpacing={ 2 }>
				<Grid item xs={ 12 } md={ 7 }>
					<Grid container spacing={ 3 }>
						<Grid item xs={ 12 } md={ 7 }>
							<Activity />
						</Grid>
						<Grid item xs={ 12 } md={ 5 }>
							<TradingViewWidget {...{ widget: 'mini-symbol-overview', height: 320 }} />
						</Grid>
					</Grid>
					<Promo />
				</Grid>
				<Grid item xs={ 12 } md={ 5 }>
					<TradingViewWidget {...{ widget: 'events', height: 415 }} />
				</Grid>
				<Grid item xs={ 12 } md={ 7 }>
					<TradingViewWidget {...{ widget: 'screener', height: 320 }} />
				</Grid>
				<Grid item xs={ 12 } md={ 5 }>
					<TradingViewWidget {...{ widget: 'forex-heat-map', height: 320 }} />
				</Grid>
			</Grid>
		</Container>
	)
}

const useStyles = makeStyles ( theme => ({
	container: {
		paddingLeft: 0,
		paddingRight: 0,
	}
}) );

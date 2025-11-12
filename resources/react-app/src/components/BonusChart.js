import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Typography, Grid } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import theme from 'theme';


export default function BonusChart ( { data } ) {

	const classes = useStyles(),
		{ t } = useTranslation();

	const CustomTooltip = ({ active, payload, label }) => {
		if (active && payload && payload.length) {
			return (
				<Grid container className={ classes.tooltip } spacing={ 2 }>
					<Grid item xs={ 12 }>
						<Typography variant="subtitle1" className={ classes.label }>{ label }</Typography>
					</Grid>
					<Grid item xs={ 6 }>
						{ t('user.bonusAmount') }
					</Grid>
					<Grid item xs={ 6 }>
						${ payload[0].value }
					</Grid>
					<Grid item xs={ 6 }>
						{ t('accounts.header') }
					</Grid>
					<Grid item xs={ 6 }>
						{ payload[0].payload['accounts'] }
					</Grid>
				</Grid>
			);
		}

	  return null;
	};

	return (
	  <ResponsiveContainer width="100%" height="100%">
		<BarChart
		  width={ 500 }
		  height={ 280 }
		  data={ data }
		  margin={{
			top: 25,
			right: 30,
			left: 20,
			bottom: 10,
		  }}
		>
		  <CartesianGrid strokeDasharray="3 3" />
		  <XAxis dataKey="name" />
		  <YAxis />
		  <Tooltip content={<CustomTooltip />} />
		  <Bar dataKey="amount" barSize={ 20 } fill={ theme.palette.secondary.main } />
		</BarChart>
	  </ResponsiveContainer>
	);
  }


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0,
	},
	tooltip: {
		background: 'rgba(255,255,255, 0.5)',
		padding: theme.spacing( 1 )
	},
	toupper: {
		textTransform: 'capitalize'
	}
}) );
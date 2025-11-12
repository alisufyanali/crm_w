import React, { useState, useCallback } from 'react';
import {
	Paper,
	Grid,
	Tab,
	Tabs,
	Box,
	Typography,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { 
	LineChart,
	XAxis,
	CartesianGrid,
	Line,
	Tooltip,
	ResponsiveContainer
} from 'recharts';
//import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import theme from 'theme';


function TabPanel ( props )
{
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={3}>
        	{children}
        </Box>
      )}
    </div>
  );
}


export default React.memo ( PartnerAnalytics );

function PartnerAnalytics ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		//{ code } = useParams(),
		[ value, setValue ] = useState(0),
		handleChange = useCallback (
			( event, newValue ) => setValue ( newValue ),
			[]
		),
	data = [
		{
			date: '9:00', hits: 1, users: 1,
		},
		{
			date: '10:00', hits: 3, users: 1,
		},
		{
			date: '11:00', hits: 5, users: 2,
		},
		{
			date: '12:00', hits: 10, users: 2,
		},
		{
			date: '15:25', hits: 25, users: 4,
		},
		{
			date: '17:55', hits: 40, users: 7,
		},
		],
		countryData = [
		{
			name: 'United States', hits: 20, users: 10,
		},
		{
			name: 'Russia', hits: 50, users: 20
		},
		{
			name: 'Canada', hits: 30, users: 50
		}
		];

	return (
		<React.Fragment>
			<Tabs
				textColor="primary"
				centered
   				indicatorColor="primary"
				variant="scrollable"
				value={ value }
				onChange={ handleChange }
				aria-label="Choose date range"
			>
				<Tab label={ t( 'partners.today' ) } />
				<Tab label={ t( 'partners.week' ) } />
				<Tab label={ t( 'partners.month' ) } />
				<Tab label={ t( 'partners.allTime' ) } />
			</Tabs>
			<TabPanel value={ value } index={ 0 }>
				<Grid container>
					<Grid item xs={ 12 } md={ 6 } className={ classes.padding }>
						<div style={{ width: '100%', height: 300 }}>
							<ResponsiveContainer>
								<LineChart
									data={ data }
									width={ 600 }
									height={ 300 }
								>
									<XAxis dataKey="date" />
									<Tooltip />
									<CartesianGrid stroke="#f5f5f5" />
									<Line type="monotone" dataKey="hits" stroke={ theme.palette.primary.main } yAxisId={0} />
									<Line type="monotone" dataKey="users" stroke={ theme.palette.secondary.main } yAxisId={1} />
								</LineChart>
							</ResponsiveContainer>
						</div>
					</Grid>
					
					<Grid item xs={ 12 } md={ 6 } className={ classes.padding }>
						<Typography variant="h6">{ t( 'partners.analytics' ) }</Typography>
						<Box mt={ 2 }>
							<TableContainer component={ Paper }>
								<Table className={ classes.table } aria-label="simple table">
									<TableHead>
										<TableRow>
											<TableCell>{ t( 'profile.country' ) }</TableCell>
											<TableCell align="right">{ t( 'partners.hits' ) }</TableCell>
											<TableCell align="right">{ t( 'partners.users' ) }</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
									{ countryData.map((row) => (
										<TableRow key={row.name}>
											<TableCell component="th" scope="row">
												{row.name}
											</TableCell>
											<TableCell align="right">{row.hits}</TableCell>
											<TableCell align="right">{row.users}</TableCell>
										</TableRow>
									))}
									</TableBody>
								</Table>
							</TableContainer>
						</Box>
					</Grid>
				</Grid>
			</TabPanel>
		</React.Fragment>
	)
}

const useStyles = makeStyles ( theme => ({
	padding: {
		padding: theme.spacing ( 2 )
	},
	input: {
		minWidth: 200
	},
	center: {
		textAlign: 'center'
	},
	margin: {
		margin: 25
	},
	marginBottom: {
		marginBottom: theme.spacing( 2 )
	},
	marginTop: {
		marginTop: 10
	},
	title: {
		fontWeight: 300,
	},
	refresh: {
		marginLeft: theme.spacing(2)
	},
	alignCenter: {
		alignItems: 'center'
	},
}) );

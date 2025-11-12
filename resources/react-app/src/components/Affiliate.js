import React, { useState } from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
import {
    Typography,
    Grid,
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import theme from 'theme';

function createData(name, amount ) {
  return { name, amount };
}

const renderActiveShape = (props) => {
  const RADIAN = Math.PI / 180;
  const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius + 10) * cos;
  const sy = cy + (outerRadius + 10) * sin;
  const mx = cx + (outerRadius + 30) * cos;
  const my = cy + (outerRadius + 30) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 22;
  const ey = my;
  const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill}>
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={payload.color}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 6}
        outerRadius={outerRadius + 10}
        fill={payload.color}
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={payload.color} fill="none" />
      <circle cx={ex} cy={ey} r={2} fill={payload.color} stroke="none" />
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#333">{`${payload.name}: ${value}`}</text>
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="#999">
        {`(Rate ${(percent * 100).toFixed(2)}%)`}
      </text>
    </g>
  );
};

export default function Affiliate () {

	const classes = useStyles(),
		{ t } = useTranslation(),
		[ activeIndex, setActiveIndex ] = useState( 0 );

	const onPieEnter = (_, index) => {
		setActiveIndex( index );
	};

	const rows = [
		createData( t('partner.affiliates'), 3 ),
		createData( t('partner.partners'), 6 ),
		createData( t('partner.other'), 30),
	];

	const data = [
		{ name: t('partner.affiliates'), value: 3, color: theme.colors.red },
		{ name: t('partner.partners'), value: 6, color: theme.palette.primary.main },
		{ name: t('partner.other'), value: 30, color: theme.colors.blue },
	];

	return (
		<React.Fragment>
			<Box m={ 2 }>
				<Typography variant="h6">
					{ t('partner.cpa') }
				</Typography>
			</Box>
			<Grid container spacing={ 2 }>
				<Grid item xs={ 12 } md={ 2 }>
					<TableContainer component={ Box }>
						<Table className={classes.table} size="small" aria-label="a dense table">
							<TableHead>
								<TableRow>
									<TableCell>{ t('common.status') }</TableCell>
									<TableCell align="right">{ t('common.amount') }</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								{rows.map((row) => (
									<TableRow key={row.name}>
										<TableCell component="th" scope="row">
											{row.name}
										</TableCell>
										<TableCell align="right">{row.amount}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</TableContainer>
				</Grid>
				<Grid item xs={ 12 } md={ 6 }>
					<Box height={ 300 } p={ 3 }>
						<ResponsiveContainer width="100%" height="100%">
							<PieChart width={400} height={300}>
								<Pie
									activeIndex={ activeIndex }
									activeShape={ renderActiveShape }
									data={ data }
									cx="50%"
									cy="50%"
									innerRadius={60}
									outerRadius={80}
									fill={ theme.palette.secondary.main }
									dataKey="value"
									onMouseEnter={ onPieEnter }
								/>
							</PieChart>
						</ResponsiveContainer>
					</Box>
				</Grid>
			</Grid>
		</React.Fragment>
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
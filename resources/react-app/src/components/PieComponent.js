import React from 'react';
import {
	PieChart,
	Pie,
	Cell,
	Tooltip,
	ResponsiveContainer
} from 'recharts';
import { useTranslation } from 'react-i18next';
import theme from 'theme';

const colors = [
	theme.colors.red,
	theme.colors.green,
	theme.colors.blue,
	'orange',
    'blue',
    'red',
    'purple',
    'green',
	'yellow'
];


export default React.memo ( PieComponent );

function PieComponent ({ rawData, preparedData, isModified = false })
{
	const { t } = useTranslation();

	return (
		<ResponsiveContainer width="100%" height="100%">
			<PieChart width={400} height={isModified ? 600 : 400}>
				<Pie
					dataKey="value"
					data={ preparedData }
					cx="50%"
					cy="50%"
					startAngle={ -90 }
					outerRadius={80}
					fill="#8884d8"
					label={ isModified ? '' : ({
						cx,
						cy,
						midAngle,
						innerRadius,
						outerRadius,
						value,
						index
					}) => {
						const RADIAN = Math.PI / 180;
						// eslint-disable-next-line
						const radius =  20 + innerRadius + (outerRadius - innerRadius);
						// eslint-disable-next-line
						const x = cx + radius * Math.cos(-midAngle * RADIAN) * 1.1;
						// eslint-disable-next-line
						const y = cy + radius * Math.sin(-midAngle * RADIAN);

						return (
						<text
							x={ x }
							y={ y }
							textAnchor={ x > cx ? "start" : "end"}
							dominantBaseline="central"
						>
							{ Object.keys( rawData )[index] === 'total' ? t( 'partners.other' ) : t( 'partners.' + Object.keys( rawData )[index] ) }
						</text>
						);
					}}
				>
					{
						preparedData?.map( ( _, index ) => (
							<Cell key={`slice-${index}`} fill={ colors[index] }/>
						))
					}
				</Pie>
				<Tooltip />
			</PieChart>
		</ResponsiveContainer>
	);
}
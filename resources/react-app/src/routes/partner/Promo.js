import React, { useState, useCallback } from 'react';
import { Tab, Tabs, Box } from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import { Waiter } from 'components';
import { Marketing, Analytics, Users } from 'routes/partner';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAutoRequest } from 'hooks';


export default React.memo ( Promo );

function Promo ()
{
	const { code } = useParams(),
		{ t } = useTranslation(),
		[ , waiter, ] = useAutoRequest ( 'getPromo', [ code ] ),
		[ value, setValue ] = useState(0),
		handleChange = useCallback (
			( event, newValue ) => setValue ( newValue ),
			[]
		);

	return (
		<React.Fragment>
			<StyledTabs
				textColor="primary"
				indicatorColor="primary"
				value={ value }
				variant="scrollable"
				onChange={ handleChange }
				aria-label="Choose promo tab"
			>
				<StyledTab label={ t( 'partner.marketing' ) } { ...changeTab ( 0 ) } />
				<StyledTab label={ t( 'partner.analytics' ) } { ...changeTab ( 1 ) } />
				<StyledTab label={ t( 'partner.summary' ) } { ...changeTab ( 2 ) } />
			</StyledTabs>
			<TabPanel index={ 0 } {...{ value }}>
				<Marketing />
			</TabPanel>
			<TabPanel index={ 1 } {...{ value }}>
				<Analytics />
			</TabPanel>
			<TabPanel index={ 2 } {...{ value }}>
				<Users />
			</TabPanel>
			{ waiter &&
				<Waiter />
			}
		</React.Fragment>
	)
}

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
				<Box p={ 3 }>
					{ children }
				</Box>
			)}
		</div>
	);
}

const changeTab = index => ({
	id: `simple-tab-${ index }`,
	'aria-controls': `simple-tabpanel-${ index }`
}),
StyledTabs = withStyles ( theme => ({
	root: {
		borderBottom: '1px solid #ededed',
		paddingLeft: 40
	},
	indicator: {
		display: 'flex',
		justifyContent: 'center',
		backgroundColor: theme.palette.primary.main,
		'& > div': {
			maxWidth: 40,
			width: '100%',
			backgroundColor: '#635ee7'
		}
	}
}) )( Tabs ),
StyledTab = withStyles ( theme => ({
	root: {
		textTransform: 'none',
		fontWeight: 300,
		'&:hover': {
			color: theme.palette.primary.main
		},
		'&:focus': {
			color: theme.palette.primary.main
		}
	}
}) )( props => <Tab { ...props } /> );

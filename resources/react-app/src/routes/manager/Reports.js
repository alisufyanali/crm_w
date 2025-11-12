import React, { useEffect, useState, useMemo } from 'react';
import { Container, Grid, Paper, Typography, Box, Tabs, Tab } from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { Waiter, TableComponent, BonusChart, Affiliate } from 'components';
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { useRequest } from 'hooks';
import { format, parseISO } from 'date-fns';
import theme from 'theme';


export default function ManagerReports ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ data, setData ] = useState ( [] ),
		[ bonus, setBonus ] = useState( [] ),
		[ waiter, request ] = useRequest ( 'getPartnersBonus' ),
		columns = [
			{
				name:'name',
				label: t( 'common.user' ),
				options: {
					filter: false,
					sort: true,
				}
			},
			{
				name:'accounts',
				label: t( 'accounts.header' ),
				options: {
					filter: false,
					sort: true,
				}
			},
			{
				name:'amount',
				label: t( 'common.amount' ),
				options: {
					filter: false,
					sort: true,
				}
			}
		],
		bonusColumns = [
			{
				name:'created_at',
				label: t( 'common.date' ),
				options: {
					filter: false,
					sort: true,
					customBodyRender: (value, tableMeta, updateValue) => (
						<React.Fragment> { format( parseISO( value ), 'dd/MM/yyyy HH:mm:ss' ) } </React.Fragment>
					)
				}
			},
			{
				name:'user_id',
				label: t( 'common.user' ),
				options: {
					filter: false,
					sort: true,
				}
			},
			{
				name:'amount',
				label: t( 'common.amount' ),
				options: {
					filter: false,
					sort: true,
				}
			},
			{
				name:'comment',
				label: t( 'common.comment' ),
				options: {
					filter: false,
					sort: true,
				}
			}
		],
		options = {
			filterType: 'dropdown',
			selectableRows: 'none',
			elevation: 0,
			responsive: 'simple'
		},
		header = t('partner.bonusPartner'),
		bonusHeader = t('partner.bonusHistory');
		
		useEffect (
			() => {
				request ()
					.then ( ( { error, response } = {} ) => {
						if( !!response ) {
							setData ( response.result.bonus );
							setBonus ( response.result.history );
						}
					} );
			},
			[ request ]
		);

		const routes = useMemo (
				() => (
					[
						t('partner.refer'),
						t('partner.cpa'),
						t('partner.rebates'),
						t('partner.multilevel'),
					]
				),
				[ t ]
			),
			[ value, setValue ] = useState ( 0 ),
			{ id } = useParams(),
			navigate = useNavigate();

	function changeTab ( index ) {
		return {
			id: `simple-tab-${index}`,
			'aria-controls': `simple-tabpanel-${index}`,
		};
	}

	const handleChange = ( event, newValue ) => {
		setValue ( newValue );
		navigate ( '/reports/' + routes[ newValue ] );

	};

	const StyledTabs = withStyles({
		root: {
			borderBottom: '1px solid #ededed',
		},
		indicator: {
			display: 'flex',
			justifyContent: 'center',
			backgroundColor: theme.palette.primary.main,
			'& > div': {
				maxWidth: 40,
				width: '100%',
				backgroundColor: '#635ee7',
			},
		},
	})(Tabs);

	const StyledTab = withStyles(theme => ({
		root: {
			fontWeight: 300,
			textTransform: 'inherit',
			'&:hover': {
				color: theme.palette.primary.main,
			},
			'&:focus': {
				color: theme.palette.primary.main,
			}
		}
	}))(props => <Tab { ...props } />);


	useEffect (
		() => {
			const index = routes.indexOf ( id );

			setValue ( index );
		},
		[ id, routes ]

	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 2 }>
				<Grid item xs={ 12 }>
					<Paper className={ classes.paper }>
					{ !waiter ?
						<React.Fragment>
							<StyledTabs variant="scrollable" scrollButtons={ true } value={value}  onChange={ handleChange } aria-label={ t( 'menu.bonus' ) }>
								{ routes.map( ( id, i ) => <StyledTab key={ id } className={ classes.tabs } label={ id } { ...changeTab ( i ) } />)}
							</StyledTabs>
							<TabPanel value={ value } index={ 0 }>
								<Grid container spacing={ 2 }>
									<Grid item md={ 6 } xs={ 12 }>
										<TableComponent {...{ columns, data, options, title: header } } />
									</Grid>
									<Grid item md={ 6 }  xs={ 12 }>
										<BonusChart {...{ data }} />
									</Grid>
									<Grid item xs={ 12 }>
										<TableComponent {...{ columns: bonusColumns, data: bonus, options, title: bonusHeader } } />
									</Grid>
								</Grid>
							</TabPanel>
							<TabPanel value={ value } index={ 1 }>
								<Affiliate />
							</TabPanel>

							<TabPanel value={ value } index={ 2 }>
								<Grid container spacing={ 2 }>
									<Grid item xs={ 12 }>
										<Box m={ 2 }>
											<Typography variant="h6">
												{ t( 'partner.rebate' ) }
											</Typography>
										</Box>
									</Grid>
								</Grid>
							</TabPanel>

							<TabPanel value={ value } index={ 3 }>
								<Grid container spacing={ 2 }>
									<Grid item xs={ 12 }>
										<Box m={ 2 }>
											<Typography variant="h6">
												{ t( 'partner.multilevel' ) }
											</Typography>
										</Box>
									</Grid>
								</Grid>
							</TabPanel>
						</React.Fragment>
						:
						<Waiter />
					}
					</Paper>
				</Grid>
			</Grid>
		</Container>
	)
}

function TabPanel(props) {
	const { children, value, index, ...other } = props;


	return (
		<Typography
			component="div"
			role="tabpanel"
			hidden={value !== index}
			id={`simple-tabpanel-${index}`}
			aria-labelledby={`simple-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Typography>
	);
}


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0,
	},
	toupper: {
		textTransform: 'capitalize'
	}
}) );

import React, { useState, useCallback, useEffect } from 'react';
import { Typography, Container, Grid, Paper, Box, Divider, Tabs, Tab } from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { Icon, Profile as ProfileComponent, ColorButton, UploadTable, WithdrawalDigital } from 'components';
import { useAutoRequest, useModal } from 'hooks';
import { useTranslation } from 'react-i18next';
import { useParams } from "react-router-dom";

const changeTab = index => ({
		id: `simple-tab-${ index }`,
		'aria-controls': `simple-tabpanel-${ index }`
	}),
	getUploadsParams = [[ 'passport', 'id_front', 'id_back', 'address' ]];


export default React.memo ( Profile );

function Profile ()
{
	const classes = useStyles(),
		{ url } = useParams(),
		{ t } = useTranslation(),
		[ value, setValue ] = useState ( 0 ),
		[ uploads, setUploads ] = useState ( [] ),
		handleChange = useCallback (
			( event, newValue ) => setValue ( newValue ),
			[]
		),
		[ response ] = useAutoRequest ( 'getUploads', getUploadsParams ),
		onUpload = useCallback (
			upload => {
				if( Array.isArray(upload) ) {
					upload.forEach(element => setUploads ( uploads => uploads.concat ( element.upload) ));
				} else {
					setUploads ( uploads => uploads.concat ( upload ) );
				}
			},
			[]
		),
		[ openUploadPassportModal ] = useModal ( 'upload', { type: 'passport', message: t( 'profile.uploadPassport' ), onUpload } ),
		[ openUpload2Modal ] = useModal ( 'upload2', { onUpload } ),
		[ openUploadAddressModal ] = useModal ( 'upload', { type: 'address', message: t( 'profile.proofOfAddressComment' ), onUpload } );	
	useEffect (
		() => setUploads ( ( response && response.result ) || [] ),
		[ response ]
	);
	useEffect(
		() => {
			if( url === 'documents' ) setValue ( 1 );
			else if( url === 'wallets' ) setValue ( 2 );
			//console.warn(url);
		},
		[ url ]
	)

	return (
        <Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 3 }>
				<Grid item sm={ 12 }>
					<Paper>
						<StyledTabs onChange={ handleChange } variant="scrollable" aria-label={ t('profile.settings.header') } {...{ value }}>
							<StyledTab className={ classes.tab } label={ t('profile.header') } { ...changeTab ( 0 ) } />
							<StyledTab className={ classes.tab } label={ t('profile.documents.header') } { ...changeTab ( 1 ) } />
							<StyledTab className={ classes.tab } label={ t('profile.preferences.header') } { ...changeTab ( 2 ) } />
						</StyledTabs>
						<TabPanel className={ classes.tabPanel } index={ 0 } {...{ value }}>
							<ProfileComponent handleChange={ handleChange } />
						</TabPanel>
						<TabPanel className={ classes.tabPanel } index={ 1 } {...{ value }}>
							<Grid container spacing={ 2 }>
								<Grid item xs={ 12 } md={ 7 }>
									<Box className={ classes.uploadBox }>
										<Typography variant="h6" color="primary" className={ classes.setting }>{ t('profile.uploadID') }</Typography>
										<Divider className={ classes.marginBottom } />
										<Typography className={ classes.marginBottom }>
											{ t('profile.uploadDisclaimer') }
										</Typography>
										<Grid container justifyContent="center">
											<Grid item xs={ 3 }>
												<Grid container className={ classes.imageBox } justifyContent="center" alignItems="center">
													<Icon className={ classes.icon } icon="passport" size={ 128 } />
													<Typography className={ classes.center }>{ t('profile.passport') }</Typography>
												</Grid>
												<Grid container justifyContent="center" alignItems="center">
													<ColorButton color="secondary" variant="contained" onClick={ openUploadPassportModal }>{ t('profile.action') }</ColorButton>
												</Grid>
											</Grid>
											<Grid item xs={ 2 }>
												<Grid container className={ classes.or } justifyContent="center" alignItems="center">
													<Typography>{ t('profile.or') }</Typography>
												</Grid>
											</Grid>
											<Grid item xs={ 3 }>
												<Grid container className={ classes.imageBox } justifyContent="center" alignItems="center">
													<Icon className={ classes.icon } icon="id" size={ 128 } />
													<Typography className={ classes.center }>{ t('profile.ID') }</Typography>
												</Grid>
												<Grid container justifyContent="center" alignItems="center">
													<ColorButton color="secondary" variant="contained" onClick={ openUpload2Modal }>{ t('profile.action') }</ColorButton>
												</Grid>
											</Grid>
										</Grid>
									</Box>
								</Grid>
								<Grid item xs={ 12 } md={ 5 }>
									<Box className={ classes.uploadBox }>
										<Typography className={ classes.setting } variant="h6" color="primary">{ t('profile.proofOfAddress') }</Typography>
										<Divider className={ classes.marginBottom } />
										<Typography className={ classes.marginBottom }>
											{ t('profile.proofOfAddressComment') }
										</Typography>
										<Grid container>
											<Grid item className={ classes.centerBox } xs={ 12 }>
												<Box className={ classes.imageBox }>
													<Icon className={ classes.icon } icon="paper" size={ 128 } />
													<Typography className={ classes.center }>{ t( 'profile.proofOfAddressLabel' ) }</Typography>
												</Box>
											</Grid>
											<Grid item className={ classes.center } xs={ 12 }>
												<ColorButton color="secondary" variant="contained" onClick={ openUploadAddressModal }>{ t( 'profile.action' ) }</ColorButton>
											</Grid>
										</Grid>
									</Box>
								</Grid>
								<Grid item xs={ 12 }>
									<Box className={ classes.uploadBox }>
										<Typography className={ classes.setting } variant="h6" color="primary">{ t( 'profile.uploaded' ) }</Typography>
										<Divider className={ classes.marginBottom } />
										<UploadTable {...{ uploads, setUploads }} />
									</Box>
								</Grid>
							</Grid>
						</TabPanel>
						<TabPanel className={ classes.tabPanel } index={ 2 } {...{ value }}>
							<WithdrawalDigital />
						</TabPanel>
					</Paper>
				</Grid>
			</Grid>
		</Container>
    );
}


const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		flexDirection: 'column',
		paddingLeft: 0,
		paddingRight: 0
	},
	flex: {
		display: 'flex',
		justifyContent: 'space-between'
	},
	divider: {
		display: 'flex',
		justifyContent: 'center',
		alignContent: 'center'
	},
	marginTop: {
		marginTop: theme.spacing ( 2 )
	},
	marginBottom: {
		marginBottom: theme.spacing ( 2 )
	},
	bold: {
		fontWeight: 500
	},
	end: {
		display: 'flex',
		alignSelf: 'flex-end',
		justifyContent: 'flex-end'
	},
	center: {
		textAlign: 'center'
	},
	centerBox: {
		display: 'flex',
		justifyContent: 'center'
	},
	tab: {
		textTransfrom: 'none'
	},
	tabPanel: {
		position: 'relative'
	},
	upload: {
		display: 'flex',
		justifyContent: 'space-between',
		alignContent: 'center',
		alignItems: 'center',
		marginBottom: 15
	},
	uploadBox: {
		padding: theme.spacing ( 2 ),
		borderWidth: 1,
		borderStyle: 'solid',
		borderColor: '#ededed',
	},
	imageBox: {
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		marginBottom: theme.spacing ( 5 ),
		padding: theme.spacing ( 4 ),
		borderWidth: 1,
		borderStyle: 'solid',
		borderColor: '#ededed'
	},
	setting: {
		marginBottom: theme.spacing ( 2 ),
	},
	icon: {
		fontSize: 120,
		fill: theme.colors.darkGrey
	},
	or: {
		height: 'calc(100% - 36px)'
	},
}) );

function TabPanel ({ children, value, index, ...other })
{
	return (
		<Typography
			component="div"
			role="tabpanel"
			hidden={ value !== index }
			id={ `simple-tabpanel-${ index }` }
			aria-labelledby={ `simple-tab-${ index }` }
			{ ...other }
		>
			{ value === index && <Box p={ 3 }>{ children }</Box> }
		</Typography>
	);
}

const StyledTabs = withStyles ( theme => ({
		root: {
			borderBottom: '1px solid #ededed',
			paddingLeft: 30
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
			'&$selected': {
				color: theme.palette.primary.main
			},
			'&:focus': {
				color: theme.palette.primary.main
			}
		}
	}) )( props => <Tab { ...props } /> );

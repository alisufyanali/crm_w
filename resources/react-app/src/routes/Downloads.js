import React from 'react';
import { Container, Grid, Paper, Typography, Button } from '@mui/material';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import { Icon, Waiter, Refresh } from 'components';
import { useAutoRequest } from 'hooks';
import { useTranslation } from 'react-i18next';

// import QRCode from 'qrcode.react';
const DownloadButton = withStyles ( theme => ({
		root: {
			color: theme.colors.white,
			borderColor: theme.colors.white,
			textTransform: 'none'
		}
	}) )( Button ),
	columns = [
		{ categories: [ 'desktop-pc' ], md: 3 },
		/*{ categories: [ 'desktop-mac' ], md: 3 },
		{ categories: [ 'mobile' ], md: 6 },
		{ categories: [ 'plugins' ], md: 3 }*/
	],
	icons = {
		'desktop-pc': 'microsoft',
		'desktop-mac': 'apple',
		plugins: 'microsoft'
	},
	titles = {
		'desktop-pc': 'Desktop Terminal',
		'desktop-mac': 'MetaTrader Desktop',
		mobile: 'MetaTrader Mobile',
		plugins: 'Plugins'
	};


export default React.memo ( Downloads );

function Downloads ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		[ { result: downloads }, waiter, error, refresh ] = useAutoRequest ( 'getDownloads' );

	return (
		<Container className={ classes.container } maxWidth={ false }>
			<Grid container spacing={ 3 }>
				{ error &&
					<Refresh {...{ error, refresh }} />
				}
				{ !error && !!downloads && columns.map ( ({ categories, md }) => (
					<Grid key={ categories.join() } item xs={ 12 } {...{ md }}>
						<Paper className={ classes.paper }>
							{ categories.map ( category =>
								<div key={ category } className={ classes.category }>
									<div className={ classes.header }>
										{ !!icons[ category ] &&
											<div  className={ classes.icon }>
												<Icon size={ 16 } icon={ icons[ category ] } />
											</div>
										}
										<Typography variant="h6" className={ classes.title } color="primary">
											{ titles[ category ] }
										</Typography>
									</div>
									<Grid container spacing={ 3 }>
										{ ( downloads[ category ] || [] ).map ( ( item, i, arr ) =>
											<Grid key={ item.id } item xs={ 12 } sm={ arr.length > 1 ? 6 : 12 }>
												<Paper className={ classes.paper }>
													<div className={ classes.box }>
														<Icon color="primary" size={ 80 } icon={ item.icon } />
														<Typography variant="subtitle1" className={ classes.titleTop }>
															{ item.name }
														</Typography>
														<DownloadButton
															className={ classes.download }
															size="large"
															color="secondary"
															variant="contained"
															onClick={ () => window.open ( item.url, '_blank' ) }
														>
															{ t('common.download') }
														</DownloadButton>
													</div>
												</Paper>
											</Grid>
										) }
									</Grid>
								</div>
							) }
						</Paper>
					</Grid>
				) ) }
			</Grid>
			{ waiter &&
				<Waiter />
			}
		</Container>
	)
}


const useStyles = makeStyles ( theme => ({
	container: {
		flex: 1,
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'space-between',
		paddingLeft: 0,
		paddingRight: 0,
		position: 'relative'
	},
	paper: {
		padding: theme.spacing ( 2 )
	},
	category: {
		marginTop: 10,
		'&:first-child': {
			marginTop: 0
		}
	},
	icon: {
		marginRight: theme.spacing ( 1 )
	},
	/* qrcode: {
		padding: 20,
		display: 'none'
	},
	appstore: {
		borderRadius: 20,
		margin: '0 auto',
		width: 80,
		background: 'linear-gradient(0deg, rgba(29,120,242,1) 0%, rgba(26,189,250,1) 100%)'
	}, */
	header: {
		display: 'flex',
		alignItems: 'center',
		marginBottom: theme.spacing ( 2 )
	},
	title: {
		fontWeight: 300,
	},
	titleTop: {
		fontWeight: 300,
		marginTop: 10,
		marginBottom: 10
	},
	download: {
		maxWidth: '100%'
	},
	box: {
		textAlign: 'center'
	}
}) );

import React, { useState, useEffect } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import {
	Typography,
	Divider,
	List,
	ListItemButton,
	ListItemText,
	ListItemSecondaryAction,
	CircularProgress
 } from '@mui/material';
import RSSParser from 'rss-parser';
import { useTranslation } from 'react-i18next';
import { formatDistance } from 'date-fns';


export default function News ()
{
	const classes = useStyles(),
		{ t, i18n } = useTranslation(),
		[ feed, setFeed ] = useState();

	useEffect (
		() => {
			const CORS_PROXY = 'https://cors-anywhere.herokuapp.com/',
				parser = new RSSParser();

			parser.parseURL (
				CORS_PROXY + 'https://' + ( i18n.language === 'en-GB' || i18n.language === 'en' ? 'www' : i18n.language ) + '.investing.com/rss/market_overview_Technical.rss',
				( err, feed ) => {
					if ( err ) throw err;

					setFeed ( feed );
				}
			);
		},
		[ t, i18n ]
	);

	return (
		<div>
			<div className={ classes.header}>
				<Typography color="primary" className={ classes.title } variant="h6">{ t( 'news.header' ) }</Typography>
				<Divider />
			</div>
			<List component="nav" className={ classes.list }>
			{ feed ?
				feed.items.map ( entry =>
					<ListItemButton key={ entry.title } divider onClick={ () => window.open ( entry.link, "_blank") }>
						<ListItemText
							className={ classes.entry }
							primary={
								<Typography
									component="span"
									variant="body2"
									color="primary"
								>
									{ entry.title }
								</Typography>
							}
							secondary={ entry.creator }
						/>
						<ListItemSecondaryAction>
							<ListItemText
								className={ classes.item }
								secondary={ formatDistance ( entry.pubDate, "MMM DD, YYYY HH:mm GMT" ) }
							/>
						</ListItemSecondaryAction>
					</ListItemButton>
				)
				:
				<div className={ classes.waiter }>
					<CircularProgress />
				</div>
			}
			</List>
		</div>
	)
}

const useStyles = makeStyles ( theme => ({
	container: {
		paddingLeft: 0,
		paddingRight: 0,
		paddingTop: 20,
		paddingBottom: 20
	},
	waiter: {
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		height: 264
	},
	list: {
		height: 250,
		overflow: 'scroll',
		padding: 0
	},
	item: {
		display: 'flex',
		justifyContent: 'flex-end',
		alignItems: 'flex-end',
		alignSelf: 'flex-end'
	},
	entry: {
		fontSize: 12
	},
	title: {
		fontWeight: 300
	},
	header: {
		paddingTop: 10,
		paddingLeft: 20,
		paddingRight: 20
	}
}) );

import React, { useEffect, useState, useCallback } from 'react';
import { EmailEdit, Waiter } from 'components';
import { Box, Snackbar, MenuList, MenuItem, Chip, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import { CopyToClipboard } from 'react-copy-to-clipboard';


export default function EmailSettings ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
	[ data, setData ] = useState( [] ),
	[ item, setItem ] = useState( {} ),
	[ open, setOpen ] = useState(false),
 	[ waiter, request ] = useRequest ( 'getEmailTemplates' );

 	const loadTemplates = useCallback(() => {
		request ()
				.then ( ( { error, response } = {} ) => {
					if(!error) {
						setData ( response?.result );
						setItem( response?.result[0] );
					}
				} );
	}, [ request ])

	useEffect (
		() => {
			loadTemplates();
		},
		[ loadTemplates ]
	);

	const handleCopy = () => {
		setOpen( true );
	};

	return (
		<div className={ classes.container }>
			{ !waiter ?
				<React.Fragment>
					<div className={ classes.flex }>
						<Box p={2}>
							<Typography color="primary" variant="h6">
								{ t('common.email') + ' ' + t('common.name') }
							</Typography>
						</Box>
						<MenuList>
						{ data.map( ( template ) =>
							<MenuItem
								key={ template.id }
								selected={ template.id === item.id ? true : false }
								onClick={ () => setItem( data.find( x => x.id === template.id ) ) }
							>
								{ template.name }
							</MenuItem>
						)
						}
						</MenuList>
					</div>
					<div className={ classes.editor }>
						<EmailEdit {...{ item, loadTemplates }} />
					</div>
					<Box className={ classes.flex } p={2}>
						<Typography color="primary" variant="h6">
							{ t('emailTemplates.variables') }
						</Typography>
						{
							data.find( x => x.id === item.id )?.vars.map( ( variable ) =>
								<CopyToClipboard
									key={ variable }
									onCopy={ handleCopy }
									text={ '{{ ' + variable + ' }}' }
								>
									<Chip
										className={ classes.chip }
										label={ '{{ ' + variable + ' }}' }
										onClick={ ( e ) => {
											document.execCommand("paste");
										} }
									/>
								</CopyToClipboard>
							)
						}
					</Box>
					<Snackbar
						open={ open }
						autoHideDuration={ 1500 }
						onClose={ () => setOpen( false ) }
					>
						<Box
							p={ 1 }
							boxShadow={ 3 }
							color="white"
							bgcolor="secondary.main"
						>
							<Typography>Variable successfully copied!</Typography>
						</Box>
					</Snackbar>
				</React.Fragment>
				:
				<Waiter />
			}
		</div>
	);
}

const useStyles = makeStyles ( theme => ({
	container: {
		display: 'flex',
		justifyContent: 'space-between',
		alignContent: 'space-between',
		'@media (max-width: 414px)': {
			display: 'none'
		}
	},
	editor: {
		flex: 6,
	},
	flex: {
		flex: 1
	},
	chip: {
		marginRight: theme.spacing(1),
		marginTop: theme.spacing(1)
	}
}));
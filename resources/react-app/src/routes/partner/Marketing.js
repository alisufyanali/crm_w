import React, { useState } from 'react';
import { Grid, Box, Typography, TextField, Divider } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ColorButton } from 'components';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';


export default React.memo ( PartnerMarketing );

function PartnerMarketing ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		{ code } = useParams(),
		[ linkText, setLinkText ] = useState( t( 'partners.tradeNow' ) ),
		handleTextChange = (event) => {
			setLinkText(event.target.value);
		};

	return (
        <React.Fragment>
			<Box className={ classes.padding }>
				<Typography variant="subtitle1" className={ classes.marginBottom }>
					{ t( 'partners.registrationLink' ) }: <a href={ window.location.origin + '/ref?code=' + code }>{ window.location.origin }/ref?code={ code }</a>
				</Typography>
				<Divider className={ classes.marginBottom } />
				<Grid container>
					<Grid item xs={ 12 } md={ 4 }>
						<Typography variant="subtitle1" className={ classes.marginBottom }>{ t( 'common.type' ) + ': ' + t( 'partners.textLink' ) }</Typography>
						<TextField
							id="text-link"
							label={ t( 'partners.linkText' ) }
							onChange={ handleTextChange }
							value={ linkText }
							variant="outlined"
						/>
					</Grid>
					<Grid item xs={ 12 } md={ 8 }>
						<Box mt={ 5 }>
							<Grid container justifyContent="flex-end">
								<TextField
									id="embed-text"
									label={ t( 'partners.embedCode' ) }
									disabled
									multiline
									fullWidth
									rows={ 2 }
									value={ `<a href="${ window.location.origin}/ref?code=${code}" target="_blank">${ linkText }</a>` }
									variant="outlined"
								/>
								<ColorButton
									color="primary"
									variant="contained"
									className={ classes.copyButton }
								>
									{ t( 'partner.copy' ) }
								</ColorButton>
							</Grid>
						</Box>
					</Grid>
				</Grid>
				<Divider className={ classes.marginBottom } />
				<Grid container>
					<Grid item xs={ 12 } md={ 4 }>
						<Typography variant="subtitle1" className={ classes.marginBottom }>{ t( 'common.type' ) + ': ' +  t( 'partners.imageLink' ) }</Typography>
						<img width="80%" alt="" src={ 'https://portal.zelcode.ru/promo/utx.jpeg' } />
					</Grid>
					<Grid item xs={ 12 } md={ 8 }>
						<Box mt={ 5 }>
							<Grid container justifyContent="flex-end" alignContent="flex-start">
								<TextField
									id="embed-image"
									label={ t( 'partners.embedCode' ) }
									disabled
									multiline
									fullWidth
									rows={ 3 }
									value={ `<a href="${ window.location.origin}/ref?code=${code}" target="_blank"><img src="https://portal.zelcode.ru/promo/utx.jpeg"/></a>` }
									variant="outlined"
								/>
								<ColorButton
									color="primary"
									variant="contained"
									className={ classes.copyButton }
								>
									{ t( 'partner.copy' ) }
								</ColorButton>
							</Grid>
						</Box>
					</Grid>
				</Grid>
			</Box>
		</React.Fragment>
    );
}

const useStyles = makeStyles ( theme => ({
	padding: {
		padding: theme.spacing(1)
	},
	marginBottom: {
		marginBottom: theme.spacing(2)
	},
	copyButton: {
		marginTop: theme.spacing(2),
		marginBottom: theme.spacing(2),
		alignSelf: 'flex-end'
	},
}) );

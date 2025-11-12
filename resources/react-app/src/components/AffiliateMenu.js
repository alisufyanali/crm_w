import React, { useState, useEffect, useCallback } from 'react';
import { TextField, MenuItem, Grid } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ColorButton } from 'components';
import { useRequest } from 'hooks';
import Add from '@mui/icons-material/Add';
import actions from 'actions';


export default function AffiliateMenu ()
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		dispatch = useDispatch(),
		[ waiter, request ] = useRequest ( 'resource', false, false, true ),
		user = useSelector ( ({ user }) => user ),
		[ account, setAccount ] = useState(''),
		[ kickoff, setKickoff ] = useState ( 0 ),
		[ accounts, setAccounts ] = useState( [] ),
		onChange = useCallback (
			( e, { setErrors } ) => request ( 'affiliateAccounts', 'patch', e.target.value )
				.then ( ({ error, response: { result } = {} }) => {
					if ( error )
					{
						if ( error.errors ) setErrors ( error.errors );
					}
					else
					{
						setAccounts ( result || [] );
						setAccount ( result.find(acc => acc.active)?.id || [] );
					}
				} ),
			[ request ]
		);

		useEffect (
			() => {
				request ( 'affiliateAccounts' )
					.then ( ( { error, response: { result } = {} } = {} ) => {
						if ( !error )
						{
							setAccounts ( result || [] );
							setAccount ( result.find(acc => acc.active)?.id || [] );
						}
					} );
			},
			[ request, kickoff ]
		);
	
	return (
		<Grid item xs={ 12 } md={ 3 } align="right">
			{ accounts.length !== 0 &&
				<TextField
					select
					className={ classes.select }
					label={ t('common.active') }
					value={ account }
					onChange={ onChange }
					size="small"
					variant="outlined"
				>
					{ !waiter && accounts.map( (acc) =>
						<MenuItem key={ acc.id } value={ acc.id }>
							{ acc.account }
						</MenuItem>
					)}
				</TextField>
			}
			<ColorButton
				variant="contained"
				color="secondary"
				onClick={ () => dispatch ( actions.openModal ( 'affiliate', { refresh: () => setKickoff ( n => n + 1 ) } ) ) }
				startIcon={<Add />}
			>
				{ user.roles.findIndex(role => role.match ( 'affiliate' ) ) !== -1 ? t('partners.affiliateAccount') : t('partners.ibAccount') }
			</ColorButton>
		</Grid>
	);
}

const useStyles = makeStyles ( theme => ({
	select: {
		marginRight: theme.spacing( 2 ),
		minWidth: 100
	}
}));

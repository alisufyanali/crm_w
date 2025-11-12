import React from 'react';
import { Box, Typography, TextField, MenuItem } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import clsx from 'clsx';

const date = new Date();


export default function Language ({ dark })
{
	const classes = useStyles(),
		{ t, i18n } = useTranslation(),
		{ waiter, settings } = useSelector ( st => st.settings );

	const changeLanguage = lng => {
		i18n.changeLanguage ( lng.split ( '-' )[ 0 ] );
	};

	return (
		<Box className={ clsx ( classes.footer, dark && classes.active ) }>
			<Typography variant="body2">
				&copy; { !waiter && ( date.getFullYear() + ' ' + settings.company.value ) }
			</Typography>
			{ !waiter &&
				<TextField
					className={ clsx ( classes.select, dark && classes.languageDark ) }
					label={ t ( 'common.language' ) }
					id="lang"
					select
					defaultValue={ i18n.language.split ( '-' )[ 0 ] }
					variant="outlined"
					size="small"
					onChange={ e => changeLanguage ( e.target.value ) }
				>
					{ Object.entries ( settings.languages ).map ( ([ key, value ]) =>
						<MenuItem
							key={ key }
							value={ key }
						>
							{ value }
						</MenuItem>
					) }
				</TextField>
			}
		</Box>
	);
}


const useStyles = makeStyles ( theme => ({
	footer: {
		display: 'flex',
		justifyContent: 'flex-end',
		alignItems: 'center',
		marginBottom: theme.spacing ( 3 ),
		paddingTop: 20
	},
	active: {
		color: theme.colors.white
	},
	select: {
		marginLeft: theme.spacing ( 3 ),
		minWidth: 110
	},
	languageDark: {
		'& label': {
			color: theme.colors.white,
			'&.Mui-focused': {
				color: theme.colors.white
			}
		},
		'& .MuiSelect-select:focus': {
			borderColor: 'rgba(255,255,255,0.23)',
		},
		'& .MuiInputBase-input': {
			color: theme.colors.white,
		},
		'& .MuiOutlinedInput-notchedOutline': {
			borderColor: 'rgba(255,255,255,0.23)',
		},
		'& .MuiSelect-icon': {
			fill: theme.colors.white,
		},
		'&:hover .MuiOutlinedInput-notchedOutline': {
			borderColor: theme.colors.white
		}
	}
}) );

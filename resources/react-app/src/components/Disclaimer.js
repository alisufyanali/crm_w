import React, { useEffect } from 'react';
import { Typography, Container } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import makeStyles from '@mui/styles/makeStyles';
import actions from 'actions';


export default function Disclaimer( { dark } ) {
	const classes = useStyles(),
		dispatch = useDispatch(),
		{ waiter, settings } = useSelector ( st => st.settings );

	useEffect (
		() => {
			dispatch ( actions.settingsRequest() );
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[]
	);

	return (
		<Container className={ classes.container } maxWidth={ false }>
			{ !waiter &&
				<Typography className={ dark ? classes.disclaimerDark : classes.disclaimerLight }>
					{ settings.disclaimer.value.split('\\n').map( (item, key) => {
						return ( key === 0 ) ? item : [ <br key={ key } />, item ]
					}) }
				</Typography>
			}
		</Container>
	)
}

const useStyles = makeStyles((theme) => ({
	container: {
		paddingLeft: 0,
		paddingRight: 0,
		paddingTop: 0,
		paddingBottom: 20,
		minHeight: 100
	},
	footer: {
		display: 'flex',
		justifyContent: 'flex-end',
		alignItems: 'center',
		marginBottom: theme.spacing(3)
	},
	active: {
		color: theme.colors.white
	},
	marginLeft: {
		marginLeft: theme.spacing(3),
	},
	link: {
		textDecoration: 'none',
		color: 'inherit'
	},
	disclaimerDark: {
		fontSize: '.8em',
		color: theme.colors.white
	},
	disclaimerLight: {
		fontSize: '.8em',
		color: theme.colors.darkGrey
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
	},

}));
import { createTheme } from '@mui/material/styles';


const theme = createTheme ({
	palette: {
		primary: {
			main: '#440A95',
			dark: '#170741',
			light: '#8A39FF'
		},
		secondary: {
			main: '#78E261'
		}
	},
	components: {
		header: '#170741',
		menu: '#440A95',
		article: '#440A95',
		promo: 'linear-gradient(45deg, #FA46FF 0%, #3D0194 100%)',
	},
	colors: {
		up: '#51a49a',
		text: '#58595B',
		black: '#000000',
		upper: '#85BFB8',
		down: '#de5e57',
		downer: '#e78e89',
		grey: '#F2F5F8',
		darkGrey: '#757575',
		addGrey: '#F9FBFC',
		white: '#ffffff',
		background: '#00D2AC',
		messages: '#DFD5ED',
		messagesText: '#3B3664',
		border: '#CCC',
		red: '#FC3250',
		blue: '#a1d1ff',
		green: '#78E261',
		skype: '#00aff0',
		darkSkype: '#00709a',
		gradient: 'linear-gradient(90deg, #FA46FF 0%, #3D0194 100%)',
		opacity: 'rgb(44, 196, 130, 0.2)'
	},
	typography: {
		header: {
			fontFamily: [
				'"Bebas Neue"',
				'sans-serif'
			]
		},
	    fontFamily: [
			'-apple-system',
			'BlinkMacSystemFont',
			'"Segoe UI"',
			'Avenir Next',
			'"Helvetica Neue"',
			'Arial',
			'sans-serif',
			'"Apple Color Emoji"',
			'"Segoe UI Emoji"',
			'"Segoe UI Symbol"',
	    ].join(','),
	}
});

export default createTheme(theme, {
	components: {
		MUIDataTableToolbar: {
			styleOverrides: {
				root: {
					color: theme.palette.primary.main,
					paddingLeft: theme.spacing ( 2 ),
					paddingRight: theme.spacing ( 2 ),
					fontWeight: 500
				}
			}
		},
		MUIDataTableTableHead: {
			styleOverrides: {
				root: {
					color: theme.palette.primary.main,
				}
			}
		}
	}
});
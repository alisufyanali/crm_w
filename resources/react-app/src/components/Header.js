import React, { useRef, useCallback, useState, useEffect } from 'react';
import withStyles from '@mui/styles/withStyles';
import makeStyles from '@mui/styles/makeStyles';
import {
	AppBar,
	Toolbar,
	Typography,
	Button,
	MenuItem,
	MenuList,
	ListItemSecondaryAction,
	Slide,
	ClickAwayListener,
	Grow,
	Paper,
	Popper,
	Divider,
	useScrollTrigger
} from '@mui/material';

import PropTypes from 'prop-types';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link } from 'react-router-dom';
import { Avatar } from 'components';
import { useDidUnmount, useRequest, useAction } from 'hooks';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

const CustomButton = withStyles ( theme => ({
	root: {
		color: theme.colors.white,
		borderColor: theme.colors.white,
		textTransform: 'none'
	}
}) )( Button );

function HideOnScroll ( props )
{
	const { children, window } = props;
	// Note that you normally won't need to set the window ref as useScrollTrigger
	// will default to window.
	// This is only being set here because the demo is in an iframe.
	const trigger = useScrollTrigger ({ target: window ? window() : undefined });

	return (
		<Slide appear={ false } direction="down" in={ !trigger }>
			{ children }
		</Slide>
	);
}

HideOnScroll.propTypes = {
	children: PropTypes.element.isRequired,
	/**
	 * Injected by the documentation to work in an iframe.
	 * You won't need it on your project.
	 */
	window: PropTypes.func,
};

export default function Header ( props )
{
	const classes = useStyles(),
		{ t } = useTranslation(),
		user = useSelector ( ({ user }) => user ),
		authorized = !!user,
		{ permissions = {} } = user || {},
		anchorRef = useRef ( null ),
		[ open, setOpen ] = useState ( false ),
		//clearError = useCallback ( () => setError ( false ), [] ),
		[ , setError ] = useState ( false ),
		[ , request ] = useRequest ( 'logout' ),
		didUnmount = useDidUnmount(),
		dispatchLogout = useAction ( 'logout' ),
		logout = useCallback (
			e => {
				e.preventDefault();

				request()
					.then ( ( { error } = {} ) => {
						if ( didUnmount.current ) return;

						// TODO: handle error.
						dispatchLogout();

						setOpen ( false );
						setError ( !!error );
					} )
			},
		[ request, didUnmount, dispatchLogout ]
	);

	const handleToggle = () => {
		setOpen ( prevOpen => !prevOpen );
	};

	const handleClose = event => {
		if ( anchorRef.current && anchorRef.current.contains ( event.target ) ) return;

		setOpen ( false );
	};

	function handleListKeyDown ( event )
	{
		if ( event.key === 'Tab' )
		{
			event.preventDefault();

			setOpen ( false );
		}
	}

	// return focus to the button when we transitioned from !open -> open
	const prevOpen = useRef ( open );

	useEffect (
		() => {
			if ( prevOpen.current === true && open === false && anchorRef.current )
			{
				anchorRef.current.focus();
			}

			prevOpen.current = open;
		},
		[ open ]
	);

	return (
		<React.Fragment>
			<HideOnScroll { ...props }>
				<AppBar className={ classes.appbar } elevation={ 0 }>
					<Toolbar>
						{/*<Typography variant="h6" className={ classes.title }>Core Liquidity Markets</Typography>*/}
						<div className={ classes.title }>
							<img className={ classes.logo } src="/logo.png" alt="Logo" />
						</div>
						{ authorized ?
							<React.Fragment>
								<Button
									ref={ anchorRef }
									aria-controls={ open ? 'menu-list-grow' : undefined }
									aria-haspopup="true"
									onClick={ handleToggle }
								>
									<Avatar size={ 32 } />
									<Typography className={ classes.username }>
										{ user.username }
									</Typography>
									<ExpandMoreIcon className={ classes.expand } />
								</Button>
								<Popper
									className={ classes.menu }
									anchorEl={ anchorRef.current }
									role={ undefined }
									transition
									disablePortal
									{...{ open }}
								>
									{({ TransitionProps, placement }) => (
										<Grow
											{...TransitionProps}
											style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
										>
											<Paper className={ classes.account }>
												<div className={ classes.profileBox }>
													<Avatar size={ 64 } />
													<Typography variant="h6">
														{ user.username }
													</Typography>
													<Typography variant="body1">
														{ user.email }
													</Typography>
												</div>
												<Divider />
												<ClickAwayListener onClickAway={ handleClose }>
													<MenuList dense autoFocusItem={ open } id="menu-list-grow" onKeyDown={ handleListKeyDown }>
														<Link to="/profile" className={ classes.link }>
															<MenuItem onClick={ handleClose }>{ t('menu.settings') }</MenuItem>
														</Link>
														<Link to="/support" className={ classes.link }>
															<MenuItem onClick={ handleClose }>{ t('menu.support') }</MenuItem>
														</Link>
														{ !permissions[ 'manager-dashboard' ] &&
															<Link to="/partner" className={ classes.link }>
																<MenuItem onClick={ handleClose }><div className={ classes.flex }>{ t( 'header.inviteFriends' ) }<ListItemSecondaryAction><CustomButton size="small" variant="contained" color="secondary">{ t('header.offer') }</CustomButton></ListItemSecondaryAction></div></MenuItem>
															</Link>
														}
														<MenuItem onClick={ logout }>{ t('header.logout') }</MenuItem>
													</MenuList>
												</ClickAwayListener>
											</Paper>
										</Grow>
									)}
								</Popper>
							</React.Fragment>
							:
							<Link to="/login" className={ classes.link }>
								<CustomButton variant="outlined">{ t('common.signIn') }</CustomButton>
							</Link>
						}
					</Toolbar>
				</AppBar>
			</HideOnScroll>
			<Toolbar />
		</React.Fragment>
	);
}

const useStyles = makeStyles ( theme => ({
	root: {
		flexGrow: 1,
	},
	appbar: {
		background: theme.components.header,
	},
	flex: {
		width: '100%',
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center'
	},
	menu: {
		minWidth: 250
	},
	menuButton: {
		marginRight: theme.spacing ( 2 ),
	},
	link: {
		textDecoration: 'none',
		color: 'inherit'
	},
	username: {
		color: theme.colors.white,
		whiteSpace: 'nowrap',
		padding: 10,
		textTransform: 'none'
	},
	account: {
		paddingTop: 15,
		textAlign: 'center'
	},
	profileBox: {
		padding: 20
	},
	expand: {
		color: theme.colors.white
	},
	button: {
		color: theme.colors.white,
		borderColor: theme.colors.white
	},
	title: {
		flexGrow: 1,
		display: 'flex',
		alignItems: 'center'
	},
	logo: {
		height: 40,
	}
}) );
import 'app.css';
import React from 'react';
import { SnackbarProvider } from 'notistack';
import { makeStyles } from '@mui/styles';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import { Header, Menu, Notistack, ModalContainer, Disclaimer, Language, WelcomePopup } from 'components';
import {
	Login,
	Register,
	ForgotPassword,
	ResetPassword,
	Dashboard,
	Accounts,
	Downloads,
	Profile,
	Support,
	LoginDirect,
	// Promos,
} from 'routes';
import { Partner, Request, Promo, Promos, NewPromo, Dashboard as PromoDashboard } from 'routes/partner';
import {
	Manager,
	Leads,
	Accounts as ManagerAccounts,
	Partners,
	Deposits,
	Withdrawals,
	Transfers,
	Settings,
	Reports,
	Users,
	User,
} from 'routes/manager';
import {
	BrowserRouter as Router,
	Route,
	Routes,
	Navigate
} from 'react-router-dom';
import { useSelector } from 'react-redux';


export default function App ()
{
	const classes = useStyles(),
		{ user, init } = useSelector ( ({ user, init }) => ({ user, init }) ),
		{ permissions = {} } = user || {},
		authorized = !!user;

	if ( !init ) return null;
	return (
		<Router>
			<CssBaseline />
			<Header />
			<Container className={ authorized ? classes.authorized : classes.container } maxWidth={ false }>
				{ authorized &&
					<Menu />
				}
				{ authorized ?
					<React.Fragment>
						<div className={ classes.top }>
							<Routes>
								<Route exact path="dashboard" index element={ permissions[ 'manager-dashboard' ] ? <Manager /> : <Dashboard /> } />
								<Route exact path="downloads" element={ !!permissions.downloads ? <Downloads /> : <Navigate replace to="/" /> } />
								<Route exact path="partner" element={  permissions.partner === 2 ? <Promos /> : <Partner /> }>
									<Route exact path={'new/*'} element={ permissions.partner === 2 ? <NewPromo /> : <Navigate replace to="/" /> } />
									<Route exact path={':code/*'} element={ permissions.partner === 2 ? <Promo /> : <Navigate replace to="/" /> } />
									<Route exact path={'*'} index element={ permissions.partner === 2 ?  <PromoDashboard /> : <Navigate replace to="/" /> } />
								</Route>
								<Route exact path="partner/join" element={ <Request /> } />
								<Route exact path="profile" element={ <Profile /> }>
									<Route exact path=":url" element={ <Profile /> } />
								</Route>
								<Route exact path="support" element={ <Support /> } />
								{/*<Route exact path={[ '/promo', '/promo/new', '/promo/:code' ]} element={ <Promos /> } />*/}
								<Route exact path="user/:id" element={ !!permissions[ 'manager-users' ] ? <User /> : <Navigate replace to="/" /> } />
								<Route exact path="users" element={ !!permissions[ 'manager-users' ]  ? <Users /> : <Navigate replace to="/" /> } />
								{ !!permissions[ 'manager-users' ] &&
									<Route exact path="users/deleted" element={ !!permissions[ 'manager-users' ] ? <Users deleted /> : <Navigate replace to="/" /> } />
								}
								{ !!permissions[ 'manager-leads' ] &&
									<Route exact path="leads" element={ <Leads /> } />
								}
								<Route exact path="accounts" element={ permissions[ 'manager-accounts' ] ? <ManagerAccounts /> : <Accounts /> } />
								{ !!permissions[ 'manager-settings' ] &&
									<Route exact path="accounts/deleted" element={ <ManagerAccounts deleted /> } />
								}
								{ !!permissions[ 'manager-deposits' ] &&
									<Route exact path="deposits" element={ <Deposits /> } />
								}
								{ !!permissions[ 'manager-withdrawals' ] &&
									<Route exact path="withdrawals" element={ <Withdrawals /> } />
								}
								{ !!permissions[ 'manager-transfers' ] &&
									<Route exact path="transfers" element={ <Transfers /> } />
								}
								{ !!permissions[ 'manager-partners' ] &&
									<Route exact path="partners" element={ <Partners /> } />
								}
								{ !!permissions[ 'manager-settings' ] &&
									<Route exact path="reports/*">
										<Route exact path="*" index element={ <Navigate replace to="Refer%20a%20friend" /> } />
										<Route exact path=":id" element={ <Reports /> } />
									</Route>
								}
								{!!permissions[ 'manager-settings' ] &&
									<Route exact path="settings/*">
										<Route exact path="*" index element={ <Navigate replace to="Products" /> } />
										<Route exact path=":id" element={ <Settings /> } />
									</Route>
								}
								<Route path="loginDirect/:login" element={ <LoginDirect /> } />
								<Route path="*" element={ <Navigate replace to="dashboard" /> } />
							</Routes>
						</div>
						<WelcomePopup {...{ user }} />
						<Language />
						{ !permissions[ 'manager-dashboard' ] &&
							<Disclaimer />
						}
					</React.Fragment>
					:
					<React.Fragment>
						<Routes>
							<Route path="login" index element={ <Login /> } />
							<Route path="loginDirect/:login" element={ <LoginDirect /> } />
							<Route path="register" element={ <Register /> } />
							<Route path="recover" element={ <ForgotPassword /> } />
							<Route exact path="password/:token" element={ <ResetPassword /> } />
							<Route path="*" element={ <Navigate replace to="login" /> } />
						</Routes>
						<Language dark />
						<Disclaimer dark />
					</React.Fragment>
				}
				{/*<Chat />*/}
			</Container>
			<SnackbarProvider>
				<Notistack />
			</SnackbarProvider>
			<ModalContainer />
		</Router>
	);
}


const useStyles = makeStyles ( theme => ({
	container: {
		background: theme.palette.primary.dark,
		fontFamily: 'Avenir Next',
		flex: 1
	},
	authorized: {
		flex: 1,
		background: '#F2F5F8',
		fontFamily: 'Avenir Next',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'space-between'
	},
	top: {
		flex: 1
	}
}) );

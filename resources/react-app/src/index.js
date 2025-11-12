import 'reactotron';
import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider, StyledEngineProvider } from '@mui/material/styles';
import { I18nextProvider } from 'react-i18next';
import { Provider } from 'react-redux';
import { Waiter } from 'components';
import App from 'App';
import theme from 'theme';
import store from 'reduxStore';
import i18n from './i18n';
import * as serviceWorker from './serviceWorker';

if ( process.env.NODE_ENV === 'development' ) console.log ( theme );

const container = document.getElementById ( 'root' );
const root = createRoot(container);

const render = Component => root.render(
	<Suspense fallback={<Waiter />}>
		<StyledEngineProvider injectFirst>
            <ThemeProvider {...{ theme }}>
                <I18nextProvider i18n={ i18n }>
                    <Provider {...{ store }}>
                        <Component />
                    </Provider>
                </I18nextProvider>
            </ThemeProvider>
        </StyledEngineProvider>
	</Suspense>
);


render ( App );

if ( module.hot )
{
	module.hot.accept (
		'./App',
		() => render (
			require ( './App' ).default // Next App
		)
	);
}

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();

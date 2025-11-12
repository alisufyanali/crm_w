import React from 'react';
import {
	Route,
	Navigate,
} from 'react-router-dom';


export default function PrivateRoute({ authorized, children, ...rest }) {
	return (
		<Route
			{...rest}
			render={({ location }) =>
				!!authorized ? (
					children
				) : (
					<Navigate
						replace
						to={{
							pathname: "/login",
							state: { from: location }
						}}
					/>
				)
			}
		/>
	);
}
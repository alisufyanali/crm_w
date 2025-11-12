import React, { useEffect, useState } from 'react';
import { Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function TradingViewWidget({ widget, height }) {
	const [ src, setSrc ] = useState(),
		{ t, i18n } = useTranslation();

	useEffect (
		() => {
			setSrc('https://s.tradingview.com/embed-widget/' + widget + '/?locale=' + i18n.language + '#%7B"width"%3A"100%25"%2C"height"%3A"100%25"%2C%7D')
		},
		[ t, i18n, widget ]
	);


	return (
		<Paper style={{ height: height }}>
			<iframe
				title={ widget }
				frameBorder="0"
				width="100%"
				height={ height }
				src={ src }
			/>
		</Paper>
	)
}
import React, { useEffect, useState } from 'react';
import makeStyles from '@mui/styles/makeStyles';
import { useTranslation } from 'react-i18next';

export default function Calendar() {
	const classes = useStyles(),
		[ src, setSrc ] = useState(),
		{ t, i18n } = useTranslation();

	useEffect (
		() => {
			setSrc('https://www.tradays.com/' + i18n.language.split('-')[0] + '/economic-calendar/widget?mode=2&dateFormat=DMY')
		},
		[ t, i18n ]
	);


	return (
		<iframe
			title="Calendar"
			width="100%"
			height="320"
			className={ classes.calendar }
			src={ src }
		/>
	)
}

const useStyles = makeStyles((theme) => ({
	calendar: {
		minHeight: 320,
		border: 'none'
	}
}));
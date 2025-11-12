import React, { useState, useEffect } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { ExpandMore } from '@mui/icons-material';
import { Waiter } from 'components';
import { useRequest } from 'hooks';

const useStyles = makeStyles((theme) => ({
	root: {
		width: '100%',
		overflowY: 'scroll',
		maxHeight: 'calc(100vh - 200px)',
	},
	heading: {
		fontSize: theme.typography.pxToRem(15),
		fontWeight: theme.typography.fontWeightRegular,
	},
}));

export default function Questions() {
	const classes = useStyles(),
		[ data, setData ] = useState ( [] ),
		[ waiter, request ] = useRequest ( 'getFaq' );

	useEffect (
		() => {
			request ()
				.then ( ( { error, response } = {} ) => {
					response && setData ( response.result );
				} );
		},
		[ request ]
	);

	return (
		<div className={classes.root}>
			{ !waiter ?
				data.map ( data =>
					<Accordion key={ data.id } square>
						<AccordionSummary
							expandIcon={<ExpandMore />}
							aria-controls="faq-content"
							id="faq-header"
						>
							<Typography>{ data.question }</Typography>
						</AccordionSummary>
						<AccordionDetails>
							<Typography>
								{ data.answer }
							</Typography>
						</AccordionDetails>
					</Accordion>
				)
				:
				<Waiter />
			}
		</div>
	);
}
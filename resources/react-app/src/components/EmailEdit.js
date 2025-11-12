import React, { useRef, useEffect, useState, useCallback } from 'react';
import EmailEditor from 'react-email-editor';
import {
	Grid,
	Box,
	TextField,
	Snackbar,
	Typography,
	MenuItem,
	Checkbox,
	FormControlLabel
} from '@mui/material';
import { useRequest } from 'hooks';
import { useTranslation } from 'react-i18next';
import { Waiter, ColorButton } from 'components';

export default function EmailEdit( { item, loadTemplates } ) {
	const emailEditorRef = useRef(null),
		{ t, i18n } = useTranslation(),
		[ waiter, settingsRequest ] = useRequest ( 'getInitSettings' ),
		[ subject, setSubject ] = useState( item.subject !== undefined ? item.subject : '' ),
		[ waiterRequest, request ] = useRequest ( 'resource', false, false, true ),
		[ open, setOpen ] = useState(false),
		[ languages, setLanguages ] = useState(null),
		[ lang, setLang ] = useState( i18n.language.split ( '-' )[ 0 ] ),
		[ result, setResult ] = useState(null),
		[ enabled, setEnabled ] = useState( item.enabled === 1 ? true : false );

	const exportHtml = () => {
		emailEditorRef.current.editor.exportHtml((data) => {
			const { design, html } = data;
			const params = { subject: subject[ lang ], language: lang, json_template: design, html_template: html, enabled: enabled };
			request ( 'emailTemplates/' + item?.id, 'put', params )
				.then ( ( { error, response } = {} ) => {
					loadTemplates();
				} );
		});
	};

	const exportTest = () => {
		const params = { id: item?.id };
		request ( 'email/test', 'post', params )
			.then ( ( { error, response } = {} ) => {
				if(!error) {
					setResult( response.result.message );
					setOpen( true );
				}
			} );
	},
	onLoad =  useCallback (
		() => {
			if(item?.json_template?.[ lang ] !== undefined) {
				const template = item?.json_template[ lang ];
				emailEditorRef.current.editor.loadDesign( template );
			}
		},
		[ item, lang ]
	);
	useEffect (
		() => {
			settingsRequest()
				.then ( ( { error, response } = {} ) => {
					setLanguages( response?.result?.languages );
				} );
		},
		[ settingsRequest ]
	);

	useEffect (
		() => {
			if ( !!emailEditorRef.current.editor ) {
				onLoad()
			}
			setSubject( item.subject !== undefined ? item.subject : '' );
			setEnabled( item.enabled === 1 ? true : false );
		},
		[ item, lang, onLoad ]
	);

	return (
        <React.Fragment>
			<Box
				padding={ 2 }
			>
				<Grid
					container
					justifyContent="space-between"
					alignItems="center"
					spacing={ 3 }
				>
					<Grid item xs={ 7 }>
						<TextField
							id="subject"
							value={ subject[ lang ] }
							fullWidth
							autoFocus
							label={ t('common.subject') }
							variant="outlined"
							onChange={ (e) => setSubject({ [ lang ]: e.target.value }) }
						/>
					</Grid>
					<Grid item xs={ 3 }>
						<Grid container justifyContent="space-between">
							<FormControlLabel
								control={
									<Checkbox
										name="enabled"
										color="secondary"
										checked={ enabled }
										onChange={ () => setEnabled ( !enabled ) }
									/>
								}
								label={ t('common.enabled') }
							/>
							{ languages &&
								<TextField
									abel={ t ( 'common.language' ) }
									id="lang"
									select
									defaultValue={ lang }
									variant="outlined"
									size="small"
									onChange={ e => setLang( e.target.value ) }
								>
									{ Object.entries ( languages ).map ( ([ key, value ]) =>
										<MenuItem
											key={ key }
											value={ key }
										>
											{ value }
										</MenuItem>
									) }
								</TextField>
							}
						</Grid>
					</Grid>
					<Grid item xs={ 2 }>
						<Grid container spacing={ 1 }>
							<Grid item xs={ 12 }>
								<ColorButton
									variant="contained"
									color="primary"
									fullWidth
									onClick={ exportHtml }
								>
									{ t('emailTemplates.save') }
								</ColorButton>
							</Grid>
							<Grid item xs={ 12 }>
								<ColorButton
									variant="contained"
									color="secondary"
									fullWidth
									onClick={ exportTest }
								>
									{ t('emailTemplates.sendTest') }
								</ColorButton>
								<Snackbar
									open={ open }
									autoHideDuration={ 1500 }
									onClose={ () => setOpen( false ) }
								>
									<Box
										p={ 1 }
										boxShadow={ 3 }
										color="white"
										bgcolor="secondary.main"
									>
										<Typography>{ result }</Typography>
									</Box>
								</Snackbar>
							</Grid>
						</Grid>
					</Grid>
				</Grid>
			</Box>
			{ !waiterRequest || !waiter ?
				<EmailEditor
					ref={ emailEditorRef }
					onReady={ onLoad }
				/>
			:
			<Waiter />
			}
		</React.Fragment>
    );
};
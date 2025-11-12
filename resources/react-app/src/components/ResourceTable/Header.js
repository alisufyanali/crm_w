import React from 'react';
import { Grid, Typography, IconButton, Badge } from '@mui/material';
import { Add, FilterList, ExpandLess, ExpandMore, GetApp } from '@mui/icons-material';
import HideColumnsPopover from './HideColumnsPopover';
import theme from 'theme';


export default function Header ({ resource, header, add, filtered, allColumns, hiddenColumns, initialHiddenColumns, importButton, graveyardButton, openFiltersPopover, hide, setHide, exportDownload })
{
	return (
        <Grid container justifyContent="space-between" alignItems="center">
			<Grid item style={{ paddingLeft: theme.spacing( 4 ) }}>
				<Typography variant="h6" sx={{ color: theme.palette.primary.main }}>{ header }</Typography>
			</Grid>
			<Grid item>
				<Grid container alignItems="center">
					{ !!graveyardButton &&
						<Grid item>
							{ graveyardButton }
						</Grid>
					}
					{ !!importButton &&
						<Grid item>
							{ importButton }
						</Grid>
					}
					<HideColumnsPopover {...{ resource, allColumns, hiddenColumns, initialHiddenColumns }} />
					{ !!openFiltersPopover &&
						<IconButton onClick={ openFiltersPopover } size="large">
							<Badge badgeContent={ filtered } color="secondary">
								<FilterList fontSize="inherit" />
							</Badge>
						</IconButton>
					}
					{ !!add &&
						<IconButton onClick={ () => add() } size="large">
							<Add fontSize="inherit" />
						</IconButton>
					}
					{ !!exportDownload &&
						<IconButton onClick={ () => exportDownload() } size="large">
							<GetApp />
						</IconButton>
					}
					<IconButton onClick={ () => setHide( !hide ) } size="large">
						{ hide ?
							<ExpandMore />
							:
							<ExpandLess />
						}
					</IconButton>
				</Grid>
			</Grid>
		</Grid>
    );
}

import React from 'react';
import {
    Typography,
    Grid,
    Badge,
    Card,
    CardContent,
    CardActionArea
} from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';


export default React.memo ( DashboardTile );

function DashboardTile ( { title, rowTitle, rowValue, subRowTitle, subRowValue, icon, badgeContent, onClick } )
{

	const classes = useStyles ();

	return (
        <Grid item xs={ 4 }>
            <Card className={ classes.root }>
                <CardActionArea onClick={ onClick }>
                        <CardContent>
                            <Grid container>
                                <Grid item xs={ 8 }>
                                    <Typography gutterBottom variant="h5" component="h2">
                                        { title }
                                    </Typography>
                                </Grid>
                                <Grid item className={ classes.right } xs={ 4 }>
                                    <Badge badgeContent={ badgeContent } color="primary">
                                        { icon }
                                    </Badge>
                                </Grid>
                            </Grid>
                            { rowTitle ?
                                <Grid container>
                                    <Grid item xs={ 8 }>
                                        <Typography variant="body2" color="textSecondary" component="p">
                                            { rowTitle }
                                        </Typography>
                                    </Grid>
                                    <Grid item className={ classes.right } xs={ 4 }>
                                        <Typography variant="body2" color="textSecondary" component="p">
                                            { rowValue }
                                        </Typography>
                                    </Grid>
                                </Grid>
                                :
                                <br />
                            }
                            <Grid container>
                                <Grid item xs={ 8 }>
                                    <Typography variant="body2" color="textSecondary" component="p">
                                        { subRowTitle }
                                    </Typography>
                                </Grid>
                                <Grid item className={ classes.right } xs={ 4 }>
                                    <Typography variant="body2" color="textSecondary" component="p">
                                        { subRowValue }
                                    </Typography>
                                </Grid>
                            </Grid>
                        </CardContent>
                </CardActionArea>
            </Card>
        </Grid>
    );
}

const useStyles = makeStyles ( theme => ({
    root: {
		flexGrow: 1
	},
	right: {
		textAlign: 'right'
	},
}));
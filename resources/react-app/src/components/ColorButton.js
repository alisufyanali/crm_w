import React from 'react';
import LoadingButton from '@mui/lab/LoadingButton';


import withStyles from '@mui/styles/withStyles';


const ColorButton = withStyles ( theme => ({
	root: {
		color: theme.colors.white,
		textTransform: 'none'
	}
}) )( LoadingButton );

export default React.memo ( ColorButton );

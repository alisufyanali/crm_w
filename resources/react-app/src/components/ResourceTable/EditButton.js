import React from 'react';
import { IconButton } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';


export default function EditButton ( props )
{
	return (
        <IconButton { ...props } size="large">
			<MoreVertIcon fontSize="inherit" />
		</IconButton>
    );
}

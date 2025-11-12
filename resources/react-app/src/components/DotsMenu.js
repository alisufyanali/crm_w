import React, { useState } from 'react';
import { IconButton, Menu } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import makeStyles from '@mui/styles/makeStyles';


export default function DotsMenu ({ demo, children, onClickResetPassword })
{
	const classes = useStyles(),
		[ anchorEl, setAnchorEl ] = useState ( null );

	const handleClick = e => setAnchorEl ( e.currentTarget );

	const handleClose = () => setAnchorEl ( null );

	return (
		<React.Fragment>
			<IconButton
				className={ classes.dots }
				size="small"
				aria-controls="dots-menu"
				aria-haspopup="true"
				onClick={ handleClick }
			>
				<MoreHorizIcon />
			</IconButton>
			<Menu
				id="dots-menu"
				anchorEl={ anchorEl }
				transformOrigin={{ vertical: 'top', horizontal: 'center' }}
				open={ Boolean ( anchorEl ) }
				onClose={ handleClose }
				transitionDuration="auto"
				elevation={ 3 }
			>
				{ React.Children.map (
					children,
					child => child && React.cloneElement (
						child,
						{ onClick: () => {
							handleClose();

							if ( child.props.onClick ) child.props.onClick();
						} }
					)
				) }
			</Menu>
		</React.Fragment>
	)
}


const useStyles = makeStyles ( theme => ({
	container: {
		paddingLeft: 0,
		paddingRight: 0,
		paddingTop: 20,
		paddingBottom: 20
	},
	footer: {
		display: 'flex',
		justifyContent: 'flex-end',
		alignItems: 'center',
		marginBottom: theme.spacing ( 3 )
	},
	marginLeft: {
		marginLeft: theme.spacing ( 3 )
	},
	link: {
		textDecoration: 'none',
		color: 'inherit'
	}
}) );

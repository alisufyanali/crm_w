import React, { useCallback } from 'react';
import { IconButton } from '@mui/material';
import makeStyles from '@mui/styles/makeStyles';
import { FirstPage, KeyboardArrowLeft, KeyboardArrowRight, LastPage } from '@mui/icons-material';


export default React.memo ( TablePaginationActions );

function TablePaginationActions ({ count, page, rowsPerPage, onPageChange })
{
	const classes = useStyles(),
		first = useCallback (
			e => onPageChange ( e, 0 ),
			[ onPageChange ]
		),
		prev = useCallback (
			e => onPageChange ( e, page - 1 ),
			[ page, onPageChange ]
		),
		next = useCallback (
			e => onPageChange ( e, page + 1 ),
			[ page, onPageChange ]
		),
		last = useCallback (
			e => onPageChange (
				e,
				Math.max ( 0, Math.ceil ( count / rowsPerPage ) - 1 ),
			),
			[ count, rowsPerPage, onPageChange ]
		);

	return (
        <div className={ classes.root }>
			<IconButton disabled={ page === 0 } onClick={ first } size="large">
				<FirstPage />
			</IconButton>
			<IconButton disabled={ page === 0 } onClick={ prev } size="large">
				<KeyboardArrowLeft />
			</IconButton>
			<IconButton
                disabled={ page >= Math.ceil ( count / rowsPerPage ) - 1 }
                onClick={ next }
                size="large">
				<KeyboardArrowRight />
			</IconButton>
			<IconButton
                disabled={ page >= Math.ceil ( count / rowsPerPage ) - 1 }
                onClick={ last }
                size="large">
				<LastPage />
			</IconButton>
		</div>
    );
}


const useStyles = makeStyles ({
	root: {
		display: 'flex'
	}
});

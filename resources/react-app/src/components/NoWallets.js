import React from 'react';
import { Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { makeStyles } from '@mui/styles';
import { ColorButton } from 'components';
import { useNavigate } from "react-router-dom";


export default React.memo (  NoWallets );

function NoWallets ()
{
	const classes = useStyles(),
        { t } = useTranslation(),
        navigate = useNavigate();

    return <div className={ classes.flex }>
                <Typography variant="h6" color="primary">{ t( 'withdrawalPreferences.noWallets' ) }</Typography>
                <ColorButton
                    variant="contained"
                    color="primary"
                    className={ classes.btn }
                    onClick={ () => navigate ( '/profile/wallets' ) }
                >
                    { t( 'withdrawalPreferences.addWallet' ) }
                </ColorButton>
            </div>
}

const useStyles = makeStyles ( theme => ({
	flex: {
		display: 'flex',
        justifyContent: 'center',
        flexDirection: 'column',
        alignItems: 'center',
		marginBottom: theme.spacing ( 2 )
	},
    btn: {
        marginTop: theme.spacing ( 2 )
    }
}) );

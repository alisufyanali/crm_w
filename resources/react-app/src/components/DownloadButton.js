import React from 'react';
import { saveAs } from 'file-saver'
import { Button, IconButton } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';


export default function DownloadButton({ url, name, icon = false, ...rest }) 
{
  const downloadImage = () => {
    saveAs( window.location.host + '/' + url,  name )
  }

  return  icon ?
        <IconButton onClick={ downloadImage } {...rest}>
            <DownloadIcon />
        </IconButton>
        :
        <Button endIcon={<DownloadIcon />} onClick={ downloadImage } {...rest}>Download</Button>;
}
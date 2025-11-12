import React from 'react';
import { Modal } from '@mui/material';
import { ModalBody } from 'components';
const style = { position: 'relative', overflow: 'hidden', maxHeight: '100%', maxWidth: '100%' };


export default React.memo ( LightboxModal );

function LightboxModal ({ src, open, onClose })
{

	return (
		<Modal
			aria-labelledby="simple-modal-title"
			aria-describedby="simple-modal-description"
			{...{ open, onClose }}
		>
			<ModalBody dense>
				<img style={ style } alt="" {...{ src }} />
			</ModalBody>
		</Modal>
	);
}

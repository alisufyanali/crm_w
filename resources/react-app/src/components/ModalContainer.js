import React, { useCallback, useEffect } from 'react';
import {
	LightboxModal,
	PasswordModal,
	TransferModal,
	TransferTermsModal,
	ImportModal,
	WithdrawalModal,
	LeverageModal,
	AccountRequestModal,
	UploadModal,
	UploadModal2,
	AlertModal,
	ImageModal,
	DocumentModal,
	EditWithdrawalModal,
	SchemaModal,
	DeleteModal,
	ApproveModal,
	TicketModal,
	AffiliateModal
} from 'components';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import actions from 'actions';

const defaultObj = {};


export default React.memo ( ModalContainer );

function ModalContainer ({ demo, setScreen })
{
	const dispatch = useDispatch(),
		location = useLocation(),
		modal = useSelector ( st => st.modal.stack[ 0 ] || defaultObj ),
		{ modalType, options = defaultObj } = modal,
		onClose = useCallback (
			( ...args ) => {
				const { modalKey, onClose } = options; 

				if ( onClose ) onClose ( ...args );

				dispatch ( actions.closeModal ( modalKey ) );
			},
			[ options, dispatch ] 
		),
		openAnotherModal = useCallback (
			( ...args ) => dispatch ( actions.openModal ( ...args ) ),
			[ dispatch ]
		);

	useEffect (
		() => {
			dispatch ( actions.resetModal() );
		},
		[ location, dispatch ]
	);

	return (
		<React.Fragment>
			<PasswordModal open={ modalType === 'password' } { ...options } {...{ onClose, openAnotherModal }} />
			<TransferModal open={ modalType === 'transfer' } { ...options } {...{ onClose, openAnotherModal }} />
			<WithdrawalModal open={ modalType === 'withdrawal' } { ...options } {...{ onClose, openAnotherModal }} />
			<LeverageModal open={ modalType === 'leverage' } { ...options } {...{ onClose, openAnotherModal }} />
			<AccountRequestModal open={ modalType === 'accountRequest' } { ...options } {...{ onClose, openAnotherModal }} />
			<UploadModal open={ modalType === 'upload' } { ...options } {...{ onClose, openAnotherModal }} />
			<UploadModal2 open={ modalType === 'upload2' } { ...options } {...{ onClose, openAnotherModal }} />
			<AlertModal open={ modalType === 'alert' } { ...options } {...{ onClose }} />
			<TransferTermsModal open={ modalType === 'terms' } { ...options } {...{ onClose }} />
			<ImageModal open={ modalType === 'image' } { ...options } {...{ onClose, openAnotherModal }} />
			<DocumentModal  open={ modalType === 'document' } { ...options } {...{ onClose, openAnotherModal }} />
			<LightboxModal open={ modalType === 'lightbox' } { ...options } {...{ onClose }} />
			<EditWithdrawalModal open={ modalType === 'editWithdrawal' } { ...options } {...{ onClose, openAnotherModal }} />
			<SchemaModal open={ modalType === 'schema' } { ...options } {...{ onClose, openAnotherModal }} />
			<DeleteModal open={ modalType === 'delete' } { ...options } {...{ onClose, openAnotherModal }} />
			<ApproveModal open={ modalType === 'approve' } { ...options } {...{ onClose, openAnotherModal }} />
			<ImportModal open={ modalType === 'import' } { ...options } {...{ onClose, openAnotherModal }} />
			<TicketModal open={ modalType === 'ticket' } { ...options } {...{ onClose, openAnotherModal }} />
			<AffiliateModal open={ modalType === 'affiliate' } { ...options } {...{ onClose, openAnotherModal }} />
		</React.Fragment>
	);
}

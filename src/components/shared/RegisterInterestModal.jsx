import React from 'react'

import CloseModalButton from '@/components/shared/CloseModal';
import Modal from '@/ui/modals/Modal';
import ReachOutForm from '@/app/[locale]/reach-out-section/ReachOutForm';

const RegisterInterestModal = ({ reachModal, toggleReachoutModal, t }) => {
    return (
        <Modal show={reachModal} background='teal-600' isRegisterModal={reachModal}>
            <div className="p-2 bg-teal-600 rounded-lg md:max-h-[630px] !max-h-[520px] overflow-auto">
                <div className='w-full flex justify-end'>
                    <div className='flex items-center w-full justify-between mb-5'>
                        <h2 className='text-white text-2xl font-semibold'>
                            {t("content.registerInterest")}
                        </h2>
                        <CloseModalButton onClose={toggleReachoutModal} />
                    </div>
                </div>
                <ReachOutForm onClose={toggleReachoutModal} reachModal={reachModal} />
            </div>
        </Modal>
    )
}

export default RegisterInterestModal
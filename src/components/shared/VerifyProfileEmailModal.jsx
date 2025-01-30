import PrimaryButton from '@/ui/buttons/PrimaryButton'
import OTPInput from '@/ui/form/OtpInput'
import CircularProgressLoader from '@/ui/loaders/CircularProgress'
import Modal from '@/ui/modals/Modal'
import Image from 'next/image'
import React from 'react'

const VerifyProfileEmailModal = ({ show, onClose, handleOtpChange, handleVerifyOtp, verifyingLoader, handleSendOtp }) => {
    return (
        <Modal show={show} onClose={onClose}>
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 focus:outline-none"
                aria-label="Close"
            >
                <Image src="/images/closeModel.svg" alt="Close" width={25} height={25} />
            </button>

            {/* Heading Section */}
            <h2 className="text-lg font-bold mb-4 text-center">Verify Your email</h2>
            <p className="text-sm text-gray-600 mb-6 text-center">
                Enter the OTP below to complete the verification.
            </p>

            {/* Content Section */}
            <>
                {/* OTP input  */}
                <OTPInput length={6} onChange={handleOtpChange} />

                {/* Verify Otp button */}
                <div className="flex justify-center">
                    <PrimaryButton onClick={handleVerifyOtp} disabled={verifyingLoader}>
                        {verifyingLoader ? <CircularProgressLoader /> : "Verify OTP"}
                    </PrimaryButton>
                </div>

                {/* Resend Otp */}
                <p className="mt-4 text-sm text-gray-500 text-center">
                    Didn&apos;t receive the OTP?
                    <span
                        onClick={handleSendOtp}
                        className="text-primary cursor-pointer hover:underline"
                    >
                        Resend OTP
                    </span>
                </p>
            </>
        </Modal>
    )
}

export default VerifyProfileEmailModal
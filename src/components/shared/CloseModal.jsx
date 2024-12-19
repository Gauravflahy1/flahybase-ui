import Image from 'next/image'
import React from 'react'

const CloseModalButton = ({ onClose }) => {
    return (
        <button
            onClick={onClose}
            className="text-green-600 hover:bg-green-100 rounded-full p-1"
        >
            <Image
                src="/images/closeModel.svg"
                height={29}
                width={29}
                alt="close"
            />
        </button>
    )
}

export default CloseModalButton
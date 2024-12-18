import React from 'react'

const CloseModalButton = ({ onClose }) => {
    return (
        <button
            onClick={onClose}
            className="text-green-600 hover:bg-green-100 rounded-full p-1"
        >
            <svg
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle cx="14.5" cy="14.5" r="14.5" fill="#D8E8D4" />
                <rect
                    x="10.2363"
                    y="9"
                    width="15.0897"
                    height="1.67664"
                    transform="rotate(45.3023 10.2363 9)"
                    fill="#3B8C27"
                />
                <rect
                    x="20.9001"
                    y="10.2417"
                    width="15.0897"
                    height="1.67663"
                    transform="rotate(135.302 20.9001 10.2417)"
                    fill="#3B8C27"
                />
            </svg>
        </button>
    )
}

export default CloseModalButton
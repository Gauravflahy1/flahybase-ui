import React from 'react'
import CircularProgressLoader from '../loaders/CircularProgress';

export const Switch = ({ checked, onClick, ariaLabel, isLoading }) => {
    const handleChange = () => {
        onClick();
    }
    return (
        <button
            role="switch"
            aria-checked={checked}
            aria-label={ariaLabel}
            onClick={handleChange}
            className={`bg-[#d0e0cc] relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#3b8c27] ${checked ? 'bg-[#3b8c27]' : 'bg-gray-200'
                }`}
        >
            {isLoading ?
                <CircularProgressLoader /> :
                <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'
                        }`}
                />
            }
        </button>
    )
}


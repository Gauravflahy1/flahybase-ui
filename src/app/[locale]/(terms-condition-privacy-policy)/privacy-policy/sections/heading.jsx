import React from 'react'

const Heading = ({ title, index }) =>
    <div className='flex gap-2'>
        <p className='text-2xl font-semibold text-gray-800'>{index}. </p>
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            {title}
        </h2>
    </div>

export default Heading
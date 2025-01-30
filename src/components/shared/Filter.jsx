import Image from 'next/image'
import React from 'react'

const FilterIcon = () => (
    <div className="flex items-center text-ms px-3 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none" >
        <Image
            src='/images/filter-icon.svg'
            width={20}
            height={20}
            alt='filter-icon'
        />
    </div>
)
export default FilterIcon
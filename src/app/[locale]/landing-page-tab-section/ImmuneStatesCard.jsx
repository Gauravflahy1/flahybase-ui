import React from 'react'
import Image from 'next/image'
import ListItem from '@/components/shared/components/ListItems'

const ImmuneStatesCards = ({ heading, content, color, imageSrc, bgColor }) => {
    return (
        <div className=' border rounded-[10px] bg-white border-[#E6EDF2]  border-1 lg:absolute xl:w-[45%] static w-[100%] immune-cards'>
            <div className='flex lg:flex-row flex-col-reverse items-center relative lg:py-[30px] py-4 lg:px-[22px] px-4'>
                <div className='lg:mt-6 mt-[10px]'>
                    <p
                        style={{ backgroundColor: color ?? '#000' }}
                        className='tme-badge px-4 text-left lg:py-3 py-2 cards-heading absolute top-0 left-0 text-white font-semibold lg:text-lg text-sm'>{heading}</p>
                    <ListItem title="Details" items={content} dotColor={color ?? "red"} dotSize={10} dotBgColor={bgColor} />
                </div>
                <Image
                    className='lg:mt-0 mt-8'
                    width={220}
                    height={233}
                    src={imageSrc}
                    alt={`immune-states-${heading}`}
                />
            </div>
        </div>
    )
}

export default ImmuneStatesCards
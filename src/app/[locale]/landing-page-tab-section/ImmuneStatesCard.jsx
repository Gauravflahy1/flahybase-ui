import React from 'react'
import Image from 'next/image'
import ListItem from '@/components/shared/components/ListItems'

const ImmuneStatesCards = ({ heading, content, color, imageSrc }) => {
    console.log('colorcolorcolor', color)
    return (
        <div className='flex'>
            <div>
                <p className='tme-badge'>{heading}</p>
                <ListItem title="Details" items={content} dotColor={color ?? "red"} dotSize={10} />
            </div>
            <Image
                width={200}
                height={200}
                src={imageSrc}
                alt={`immune-states-${heading}`}
            />
        </div>
    )
}

export default ImmuneStatesCards
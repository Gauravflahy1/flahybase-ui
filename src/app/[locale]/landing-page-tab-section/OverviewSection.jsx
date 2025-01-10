import Image from 'next/image'
import React from 'react'
import { cellTypes, getOverviewImmuneStates } from '../data'
import VideoStepPlayer from './VideoPlayerSection'
import ListItem from '@/components/shared/components/ListItems'
import ImmuneStatesCards from './ImmuneStatesCard'

const Overview = () => {

    const immuneStates = getOverviewImmuneStates(false);
    return (
        <div>
            {/* Personalizing Clinical Management by Capturing The TME.*/}
            <section className='flex flex-col gap-6'>
                <div className='flex'>
                    <div className=''>
                        <p>
                            Personalizing Clinical Management by Capturing The TME.
                        </p>
                        <p>
                            The FlahyRecovery test is built to address the difference in tumour progression across individuals resulting from variations in their genetic profiles.
                        </p>
                    </div>
                    <Image
                        width={500}
                        height={500}
                        src='/images/overeview-personalizing-clinical.svg'
                        alt='Add Report'
                    />
                </div>
                <div className='flex'>
                    <div className=''>
                        <div className='flex'>
                            <Image
                                width={60}
                                height={60}
                                src='/images/overview-tme.svg'
                                alt='Add Report'
                            />
                            <p>
                                Understanding the Tumor Microenvironment (TME)
                            </p>
                        </div>
                        <p>
                            The Tumor Microenvironment is the biological environment surrounding cancer cells, and understanding its condition especially with regards to the immune system activity is key to detecting how the tumour is progressing in the body, and how the immune system is reacting to it.
                        </p>
                    </div>
                    <div className=''>
                        <div className='flex'>
                            <Image
                                width={60}
                                height={60}
                                src='/images/overview-tme.svg'
                                alt='Add Report'
                            />
                            <p>
                                Understanding the Tumor Microenvironment (TME)
                            </p>
                        </div>
                        <p>
                            The Tumor Microenvironment is the biological environment surrounding cancer cells, and understanding its condition especially with regards to the immune system activity is key to detecting how the tumour is progressing in the body, and how the immune system is reacting to it.
                        </p>
                    </div>

                </div>

            </section>
            {/* Immune States of the TME */}
            <section>
                <p>
                    Immune States of the TME
                </p>
                <div className='flex gap-2 flex-wrap max-w-[522px]'>
                    {cellTypes.map((item) => {
                        return <div key={`${item.name}-${index}`} className='flex gap-2'>
                            <Image
                                width={40}
                                height={40}
                                src={item.icon}
                                alt='Add Report'
                            />
                            <p>
                                {item.name}
                            </p>
                        </div>
                    })}
                </div>
                <section className='flex flex-col'>
                    {immuneStates.map((section, index) => (
                        <ImmuneStatesCards
                            key={index}
                            heading={section.heading}
                            content={section.content}
                            imageSrc={section.imageSrc}
                            color={section.color}
                        />
                    ))}
                </section>


            </section>
            {/* The FlahyRecovery™ Process Step By Step  */}
            <section>
                <VideoStepPlayer />
            </section>
        </div>
    )
}

export default Overview
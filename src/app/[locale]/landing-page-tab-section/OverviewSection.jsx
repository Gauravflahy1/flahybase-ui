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
            <section className='bg-lightGreen'>
                <div className='container flex flex-col gap-6 py-4 lg:pt-12 lg-pb-4'>
                    <div className='flex justify-between gap-5 items-center flex-wrap lg:flex-nowrap gap-5 lg:gap-10 xl:gap-32'>
                        <div className='text-left max-w-[515px] w-full'>
                            <h2 className='text-dark2 text-35 font-medium leading-10 pb-2'>
                                Personalizing Clinical Management by <span className='font-bold'>Capturing The TME.</span>
                            </h2>
                            <p className='text-base text-[#425563]'>
                                The FlahyRecovery test is built to address the difference in tumour progression across individuals resulting from variations in their genetic profiles.
                            </p>
                        </div>
                        <Image
                            width={676}
                            height={474}
                            className='w-full'
                            src='/images/overeview-personalizing-clinical.svg'
                            alt='Capturing The TME'
                        />
                    </div>
                    <div className='flex justify-between gap-2 lg:gap-8 flex-wrap lg:flex-nowrap py-5'>
                        <div className='bg-white rounded-lg flex-col gap-3 border border-[#E6EDF2] p-4 hover:shadow-lg'>
                            <div className='flex justify-start gap-2 items-center pb-2'>
                                <Image
                                    width={65}
                                    height={65}
                                    src='/images/overview-tme.svg'
                                    alt='Add Report'
                                />
                                <h3 className='text-xl font-medium text-left'>
                                    Understanding the  <br />Tumor Microenvironment (TME)
                                </h3>
                            </div>
                            <p className='text-base text-left mb-1 text-[#425563] font-light'>
                                The Tumor Microenvironment is the biological environment surrounding cancer cells, and understanding its condition especially with regards to the immune system activity is key to detecting how the tumour is progressing in the body, and how the immune system is reacting to it.
                            </p>
                        </div>

                        <div className='bg-white rounded-lg flex-col gap-3 border border-[#E6EDF2] p-4 hover:shadow-lg'>
                            <div className='flex justify-start gap-2 items-center pb-2'>
                                <Image
                                    width={65}
                                    height={65}
                                    src='/images/overview-tme.svg'
                                    alt='Add Report'
                                />
                                <h3 className='text-xl font-medium text-left'>
                                FlahyRecovery's Innovative  <br />Tumor Assessment
                                </h3>
                            </div>
                            <p className='text-base text-left mb-1 text-[#425563] font-light'>
                            FlahyRecovery™ utilizes a statisitcal algorithm to assess the expression of a comprehensive gene panel of genes involved in immune system functioning and tumor response. This results in an accurate assessment of the whether the tumor is hot, intermediate, or cold, from the immunological standpoint.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Immune States of the TME */}

            <section className='bg-[#F6F6F2] py-4 lg:py-12'>
                <div className="container">
                    <h2 className='text-dark2 text-35 font-medium leading-10 pb-2 text-left pb-3'>
                    Immune States of the TME
                    </h2>
                    <div className='flex gap-4 flex-wrap max-w-[522px] bg-white rounded-lg p-5 border border-dashed border-2 border-[#E6EDF2] mb-3 lg:min-w-[550px]'>
                        {cellTypes.map((item, index) => {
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

                    <div className='flex flex-col max-w-[556px] bg-white rounded-md shadow-md border border-[#E6EDF2] p-4 text-left'>
                        {immuneStates.map((section, index) => (
                            <ImmuneStatesCards
                                key={index}
                                heading={section.heading}
                                content={section.content}
                                imageSrc={section.imageSrc}
                                color={section.color}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* The FlahyRecovery™ Process Step By Step  */}

            <section className='bg-[#FFEDE3]'>
                <VideoStepPlayer />
            </section>
        </div>
    )
}

export default Overview
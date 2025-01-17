import Image from 'next/image'
import React from 'react'
import { getOverviewImmuneStates } from '../data'
import VideoStepPlayer from './VideoPlayerSection'
import ImmuneStatesCards from './ImmuneStatesCard'
import { useTranslations } from 'next-intl'

const Overview = () => {
    const t = useTranslations('landingPage.overview')

    document.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        const triggerPoint = 1200;
      
        const childTwo = document.querySelector('.immune-state-cards div:nth-child(2)');
        const childThree = document.querySelector('.immune-state-cards div:nth-child(3)');
      
        if (scrollPosition >= triggerPoint) {
          childTwo.classList.add('animate-child');
          childThree.classList.add('animate-child');
        }
      });

    const immuneStates = getOverviewImmuneStates(t);
    return (
        <div>
            <section className='bg-lightGreen'>
                <div className='container flex flex-col gap-6 py-4 lg:pt-12 lg-pb-4'>
                    <div className='flex justify-between items-center flex-wrap lg:flex-nowrap gap-5 lg:gap-10 xl:gap-32'>
                        <div className='text-left max-w-[515px] w-full'>
                            <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 pb-2'>
                                {t('title')}
                            </h2>
                            <p className='md:text-base text-sm text-[#425563]'>
                                {t('description')}
                            </p>
                        </div>
                        <Image
                            width={676}
                            height={474}
                            className=''
                            src='/images/overeview-personalizing-clinical.webp'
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
                                <h3 className='lg:text-xl text-lg font-medium text-left'>
                                    {t('tmeUnderstanding')}
                                </h3>
                            </div>
                            <p className='md:text-base text-sm text-left mb-1 text-[#425563] font-light'>
                                {t('tmeDescription')}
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
                                <h3 className='lg:text-xl text-lg font-medium text-left'>
                                    {t('flahyRecoveryTitle')}
                                </h3>
                            </div>
                            <p className='md:text-base text-sm text-left mb-1 text-[#425563] font-light'>
                                {t('flahyRecoveryDescription')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className='bg-[#F6F6F2] py-4 lg:py-12'>
                <div className="container">
                    <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 text-left pb-7'>
                        {t('immuneStatesTitle')}
                    </h2>
                    <div className='grid lg:grid-cols-2 grid-cols-1 relative'>
                        <div className='flex flex-row justify-between  lg:max-w-[549px] bg-white rounded-lg lg:p-5 p-[10px] border-dashed border-2 gap-4 border-[#E6EDF2] mb-3 h-fit lg:min-w-[550px] w-[100%] immune-top-list'>
                            <div className='lg:w-[35%] saprator-line relative'>
                                <div className='flex items-center lg:gap-3 gap-1 mb-3'>
                                    <Image
                                        width={30}
                                        height={30}
                                        src='/images/cancer-cell.svg'
                                        alt={t('cancerCellAlt')}
                                    />
                                    <p className='text-[13px] font-medium whitespace-nowrap'>{t('cancerCell')}</p>
                                </div>
                                <div className='flex items-center lg:gap-3 gap-1'>
                                    <Image
                                        width={30}
                                        height={30}
                                        src='/images/tumor-associated-macrophages.svg'
                                        alt={t('tumorMacrophagesAlt')}
                                    />
                                    <p className='text-[13px] font-medium text-left special-width'>{t('tumorMacrophages')}</p>
                                </div>
                            </div>
                            <div className='w-[30%] mobile-width'>
                                <div className='flex items-center lg:gap-3 gap-1 mb-3'>
                                    <Image
                                        width={30}
                                        height={30}
                                        src='/images/natural-killer.svg'
                                        alt={t('naturalKillerAlt')}
                                    />
                                    <p className='text-[13px] font-medium text-left mobile-view-natural lg:whitespace-nowrap whitespace-normal'>{t('naturalKiller')}</p>
                                </div>
                                <div className='flex items-center lg:gap-3 gap-1'>
                                    <Image
                                        width={30}
                                        height={30}
                                        src='/images/dendritic-cell.svg'
                                        alt={t('dendriticCellAlt')}
                                    />
                                    <p className='text-[13px] font-medium whitespace-nowrap'>{t('dendriticCell')}</p>
                                </div>
                            </div>
                            <div className='w-[25%]'>
                                <div className='flex items-center lg:gap-3 gap-1 mb-3'>
                                    <Image
                                        width={30}
                                        height={30}
                                        src='/images/t-cell.svg'
                                        alt={t('tCellAlt')}
                                    />
                                    <p className='text-[13px] font-medium whitespace-nowrap'>{t('tCell')}</p>
                                </div>
                            </div>
                            <div className='w-[25%]'>
                                <div className='flex items-center lg:gap-3 gap-1 mb-3'>
                                    <Image
                                        width={30}
                                        height={30}
                                        src='/images/t-cell.svg'
                                        alt='Add Report'
                                    />
                                    <p className='text-[13px] font-medium whitespace-nowrap'>T-Cell</p>
                                </div>
                            </div>
                        </div>

                        <div className='flex lg:gap-0 gap-5 flex-wrap lg:min-h-[591px] h-auto immune-state-cards'>
                            {immuneStates.map((section, index) => (
                                <ImmuneStatesCards
                                    key={`immune-state-cards-${index}`}
                                    heading={section.heading}
                                    content={section.content}
                                    imageSrc={section.imageSrc}
                                    color={section.color}
                                    bgColor={section.bgColor}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className='bg-[#FFEDE3]'>
                <VideoStepPlayer />
            </section>
        </div>
    )
}

export default Overview
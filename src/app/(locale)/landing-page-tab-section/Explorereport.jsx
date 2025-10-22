import React from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const ExploreReport = () => {
    const t = useTranslations("landingPage")
    return (
        <section className='bg-[#F1EEEA] py-[50px]'>
            <div className="container mx-auto">
                <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 lg:text-center text-left pb-8'>
                    {t("exploreReport.heading")}
                </h2>
                <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-6 report-images">
                    <div>
                        <img
                           width="630"
                           height="753"
                           alt='flayrecovery tm report'
                           className='lg:block hidden'
                           src="/images/flahy-new1.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob-one.png" />
                    </div>
                    <div>
                        <img
                            width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className='lg:block hidden'
                            src="/images/flahy-report-2.png" />

                        <Image
                            width={401}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob-two.png" />
                    </div>
                    <div>
                        <img
                           width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className=' lg:block hidden'
                            src="/images/flahy-report-3.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob3.png" />
                    </div>
                    <div>
                        <img
                             width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className='lg:block hidden'
                            src="/images/flahy-report-4.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob4.png" />
                    </div>
                    <div>
                        <img
                            width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className=' lg:block hidden'
                            src="/images/flahy-report-5.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob5.png" />
                    </div>
                    <div>
                        <img
                            width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flahy-report-6.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob-six.png" />
                    </div>
                    <div>
                        <img
                             width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className='lg:block hidden'
                            src="/images/flahy-report-7.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob7.png" />
                    </div>
                    <div>
                        <img
                            width="537"
                            height="753"
                            alt='flayrecovery tm report'
                            className=' lg:block hidden newscreen-report1'
                            src="/images/flahy-report-8.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob-eight.png" />
                    </div>
                    <div>
                        <img
                            width="630"
                            height="753"
                            alt='flayrecovery tm report'
                            className='lg:block hidden '
                            src="/images/flahy-report-9.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob9.png" />
                    </div>
                    <div>

                        <img
                             width="642"
                            height="753"
                            alt='flayrecovery tm report'
                            className='lg:block hidden'
                            src="/images/flahy-report-10.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flahy-report-mob10.png" />
                    </div>

                </div>
            </div>
        </section>
    )
}

export default ExploreReport
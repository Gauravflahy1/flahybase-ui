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
                        <Image
                            width={643}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/report-cover1.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/report-mobile-cover1.png" />
                    </div>
                    <div>
                        <Image
                            width={648}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/report-cover2.png" />

                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/report-mobile-cover2.png" />
                    </div>
                    <div>
                        <Image
                            width={634}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/report-cover3.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/report-mobile-cover3.png" />
                    </div>
                    <div>
                        <Image
                            width={651}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/report-cover4.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/report-mobile-cover4.png" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={634}
                            height={760}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/report-cover5.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/report-mobile-cover5.png" />
                    </div>
                    <div>
                        <Image
                            width={648}
                            height={760}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/report-cover6.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/report-mobile-cover6.png" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ExploreReport
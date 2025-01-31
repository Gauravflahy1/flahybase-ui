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
                            width={654}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/fr-report1.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/fr-report-mobile1.png" />
                    </div>
                    <div>
                        <Image
                            width={654}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/fr-report2.png" />

                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/fr-report-mobile2.png" />
                    </div>
                    <div>
                        <Image
                            width={654}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/fr-report3.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/fr-report-mobile3.png" />
                    </div>
                    <div>
                        <Image
                            width={654}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/fr-report4.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/fr-report-mobile4.png" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={654}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/fr-report5.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/fr-report-mobile5.png" />
                    </div>
                    <div>
                        <Image
                            width={654}
                            height={753}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/fr-report6.png" />
                        <Image
                            width={399}
                            height={523}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/fr-report-mobile6.png" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ExploreReport
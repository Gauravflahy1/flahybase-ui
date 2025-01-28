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
                <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-y-8 gap-y-6">
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flayrecovery-report-1.png" />
                        <Image
                            width={384}
                            height={502}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flayrecovery-report-mob-1.webp" />
                    </div>
                    <div>
                        <Image
                            width={676}
                            height={100}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flayrecovery-report-2.png" />

                        <Image
                            width={384}
                            height={502}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flayrecovery-report-mob-2.webp" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flayrecovery-report-3.png" />
                        <Image
                            width={384}
                            height={502}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flayrecovery-report-mob-3.webp" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flayrecovery-report-4.png" />
                        <Image
                            width={384}
                            height={502}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flayrecovery-report-mob-4.webp" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flayrecovery-report-5.png" />
                        <Image
                            width={384}
                            height={502}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flayrecovery-report-mob-5.webp" />
                    </div>
                    <div
                        className=""
                    >
                        <Image
                            width={676}
                            height={100}
                            alt='flayrecovery tm report'
                            className='w-full lg:block hidden'
                            src="/images/flayrecovery-report-6.png" />
                        <Image
                            width={384}
                            height={502}
                            alt='flayrecovery tm report'
                            className='w-full lg:hidden block'
                            src="/images/flayrecovery-report-mob-6.webp" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ExploreReport
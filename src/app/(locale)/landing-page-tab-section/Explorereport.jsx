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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* First image */}
                    <Image
                        width={630}
                        height={753}
                        alt="flayrecovery tm report"
                        className="w-full"
                        src="/images/JA2.svg"
                    />

                    {/* Second image */}

                    <Image
                        width={630}
                        height={753}
                        alt="flayrecovery tm report"
                        className="w-full"
                        src="/images/JA2-1.svg"
                    />


                    {/* Third image */}
                    <Image
                        width={630}
                        height={753}
                        alt="flayrecovery tm report"
                        className="w-full"
                        src="/images/BE2.svg"
                    />

                    {/* Fourth image */}
                    <Image
                        width={630}
                        height={753}
                        alt="flayrecovery tm report"
                        className="w-full"
                        src="/images/BE2(1).svg"
                    />
                </div>


            </div>
        </section>
    )
}

export default ExploreReport
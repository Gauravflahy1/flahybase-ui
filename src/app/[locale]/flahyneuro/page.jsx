import React from 'react'
import LandingPage from '../landingPage'
import ConditionTest from '@/components/clarity/ConditionsWeTest'
import AccelerateRecovery from '@/components/clarity/AccelerateRecovery'
import GeneticsAi from '@/components/clarity/GeneticsAi'
import ClarityTestProcess from '@/components/clarity/ClarityTestProcess'
import BroadCategory from '@/components/clarity/BroadCategory'
import IntendedClarity from '@/components/clarity/IntendedClarity'
import RequestAppointment from '@/components/clarity/RequestAppointment'
import ClarityFaq from '@/components/clarity/ClarityFaq'
import ClarityReport from '@/components/clarity/ClarityReport'
import Image from 'next/image'
import ProductList from '@/components/clarity/ClarityPayment'
import ClarityTestProcessMobile from '@/components/clarity/ClarityTestProcessMobile'
import { useTranslations } from 'next-intl'

const FlahyNeuroPage = () => {
    const t = useTranslations("landingPage");

    const flahyNeuroProductDetails = {
        id: 1,
        title: "FlahyNeuro",
        subtitle: "For Precision Care in Neurology",
        priceINR: "18,000",
        priceUSD: "210",
        shipping: "Free India Shipping",
        features: [
            "FlahyNeuro’s pharmacogenetic assessment enables quick identification of the optimal treatment in conditions across Migraine, Epilepsy, Acute Pain, Neurodegeneration, Neurodevelopment , and more.",
            "Additional emerging biomarker assessments further help with care personalization, nutrition, and lifestyle changes."
        ],
    }

    return (
        <>
            <div className=" lg:bg-[url('/clarity/hero-banner.png')] bg-[#FEFAE5] bg-no-repeat bg-cover bg-center lg:py-[60px] py-[30px] ">
                <div className='container flex lg:flex-row flex-col lg:gap-[100px] gap-[34px] items-center justify-between'>
                    <div className='flex items-center lg:flex-row flex-col-reverse gap-[30px] lg:w-[59%] w-full'>
                        <div className='flex lg:flex-col flex-row gap-[22px] '>
                            <Image src={"/clarity/clarity-banner-1.png"} width={100} height={100} quality={100} alt="flahy-clarity" />
                            <Image src={"/clarity/clarity-banner-2.png"} width={100} height={100} quality={100} alt="flahy-clarity" />
                            <Image src={"/clarity/clarity-banner-3.png"} width={100} height={100} quality={100} alt="flahy-clarity" />
                        </div>
                        <Image src={"/clarity/clarity-banner-img.webp"} width={515.8} height={500.45} alt='flahy-clarity' quality={100} />
                    </div>
                    <div className='lg:w-[40%] w-full'>
                        <ProductList product={flahyNeuroProductDetails} />
                    </div>
                </div>
            </div>
            <ConditionTest />
            <AccelerateRecovery />
            <ClarityReport />
            <GeneticsAi />
            <div className="hidden lg:block">
                <ClarityTestProcess />
            </div>

            {/* Mobile & Tablet (<1024px) */}
            <div className="lg:hidden">
                <ClarityTestProcessMobile />
            </div>
            <BroadCategory />
            <IntendedClarity />
            <RequestAppointment />
            <ClarityFaq />
        </>
    )
}

export default FlahyNeuroPage
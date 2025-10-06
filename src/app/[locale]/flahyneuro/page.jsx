'use client';
import React, { useState, useEffect } from 'react'
import '../../landingPage.css'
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
import { useRouter, useSearchParams } from 'next/navigation'
import OrderConfirmationModal from '@/components/CheckoutFlow/OrderConfirmationModal'

const FlahyNeuroPage = () => {
    const t = useTranslations("landingPage");
    const router = useRouter();
    const searchParams = useSearchParams();
    const [showModal, setShowModal] = useState(false);


    const flahyNeuroProductDetails = {
        id: 1,
        title: "FlahyNeuro",
        subtitle: "For Precision Care in Neurology",
        priceINR: "18,000",
        shipping: "Free India Shipping",
        features: [
            "FlahyNeuro’s pharmacogenetic assessment enables quick identification of the optimal treatment in conditions across Migraine, Epilepsy, Acute Pain, Neurodegeneration, Neurodevelopment , and more.",
            "Additional emerging biomarker assessments further help with care personalization, nutrition, and lifestyle changes."
        ],
    }

    useEffect(() => {
        const confirmation = searchParams.get("orderConfirmation");
        if (confirmation === "true") {
            setShowModal(true);
        }
    }, [searchParams]);

    const handleCloseModal = () => {
        setShowModal(false);

        const params = new URLSearchParams(Array.from(searchParams.entries()));
        params.delete("orderConfirmation");
        params.delete("order_id");

        const newUrl = `${window.location.pathname}?${params.toString()}`;
        router.replace(newUrl, { scroll: false });
    };

    return (
        <>
            <div className=" lg:bg-[url('/clarity/hero-banner.png')] bg-[#FEFAE5] bg-no-repeat bg-cover bg-center lg:py-[60px] py-[30px] ">
                <div className='container flex lg:flex-row flex-col lg:gap-[100px] gap-[34px] items-center justify-between'>
                    <div className='flex items-center lg:flex-row flex-col-reverse gap-[30px] lg:w-[59%] w-full'>
                        <div className='flex lg:flex-col flex-row gap-[22px] rounded-full overflow-hidden'>
                            <Image className='object-cover' src={"/clarity/clarity-banner-1.webp"} width={100} height={100} quality={100} alt="flahy-clarity" />
                        </div>
                        <Image src={"/clarity/clarity-banner-img.webp"} width={515.8} height={500.45} alt='flahy-clarity' quality={100} />
                    </div>
                    <div className='lg:w-[40%] w-full'>
                        <ProductList product={flahyNeuroProductDetails} />
                    </div>
                </div>
            </div>
            <AccelerateRecovery />
            <ConditionTest />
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
            {showModal ? <OrderConfirmationModal
                show={showModal}
                onClose={handleCloseModal}
            /> : null}
        </>
    )
}

export default FlahyNeuroPage
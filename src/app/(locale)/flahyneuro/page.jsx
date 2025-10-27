'use client';
import React, { useState, useEffect } from 'react'
import '../../landingPage.css'
import AccelerateRecovery from '@/components/neuro/AccelerateRecovery'
import GeneticsAi from '@/components/neuro/GeneticsAi'
import BroadCategory from '@/components/neuro/BroadCategory'
import IntendedNeuro from '@/components/neuro/IntendedNeuro'
import RequestAppointment from '@/components/neuro/RequestAppointment'
import NeuroReport from '@/components/neuro/NeuroReport'
import Image from 'next/image'
import ProductList from '@/components/clarity/ClarityPayment'
import { useTranslations } from 'next-intl'
import { useRouter, useSearchParams } from 'next/navigation'
import OrderConfirmationModal from '@/components/CheckoutFlow/OrderConfirmationModal'
import NeuroFaq from '@/components/neuro/NeuroFaq';
import NeuroTestProcess from '@/components/neuro/NeuroTestProcess';
import NeuroTestProcessMobile from '@/components/neuro/NeuroTestProcessMobile';

const FlahyNeuroPage = () => {
    const t = useTranslations("landingPage");
    const router = useRouter();
    const searchParams = useSearchParams();
    const [showModal, setShowModal] = useState(false);
      const [popupImage, setPopupImage] = useState(null);


    const flahyNeuroProductDetails = {
        id: 1,
        title: "FlahyNeuro",
        subtitle: "For Precision Care in Neurology",
        priceINR: "16,000 (Incl. of taxes)",
        shipping: "Free India Shipping",
        features: [
            "FlahyNeuro’s pharmacogenetic assessment enables quick identification of the optimal treatment in conditions across Migraine, Epilepsy, Acute Pain, Neurodegeneration, Neurodevelopment , and more.",
            "Additional emerging biomarker assessments further help with care personalization, nutrition, and lifestyle changes."
        ],
    }

    const images = [
    "/neuro/neuro-banner1.png",
    "/neuro/neuro-banner2.png",
    "/neuro/neuro-banner3.png",
  ];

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
                        <div className="flex lg:flex-col flex-row gap-[22px]">
                                      {images.map((src, idx) => (
                                        <Image
                                          key={idx}
                                          src={src}
                                          width={100}
                                          height={100}
                                          quality={100}
                                          alt="flahy-clarity"
                                          className="cursor-pointer rounded-full w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] md:w-[100px] md:h-[100px]"
                                          onClick={() => setPopupImage(src)}
                                        />
                                      ))}
                                    </div>
                        <Image src={"/neuro/neuro-banner-img.png"} width={515.8} height={500.45} alt='flahy-clarity' quality={100} />
                    </div>
                    <div className='lg:w-[40%] w-full'>
                        <ProductList product={flahyNeuroProductDetails} />
                    </div>
                </div>
            </div>
            <div id="accelerateRecovery">
                <AccelerateRecovery />
            </div>
            
            <div id="neuro-report">
                <NeuroReport />
            </div>
            <div id="personal-ai">
                <GeneticsAi />
            </div>
            <div className="hidden lg:block">
                <NeuroTestProcess/>
            </div>

            {/* Mobile & Tablet (<1024px) */}
            <div className="lg:hidden" id='test-process-mobile'>
                <NeuroTestProcessMobile/>
            </div>
            <div id='broad-categories'>
              <BroadCategory />
            </div>
            <div id='benefits'>
              <IntendedNeuro />
            </div>
            <div id='request-appointment'>
              <RequestAppointment />
            </div>
            
            
            
            <div id="faq">
                <NeuroFaq/>
            </div>

            {/*Images FClarity Modal Popup */}
                  {popupImage && (
                    <div
                      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
                      onClick={() => setPopupImage(null)} // Close modal on background click
                    >
                      <div className="relative" onClick={(e) => e.stopPropagation()}>
                        <Image
                          src={popupImage}
                          width={500}
                          height={500}
                          alt="popup-image"
                         className="rounded-full"
                        />
                        <button
                          className="absolute w-[25px] h-[25px] rounded-full bg-[#000] flex items-center justify-center top-2 right-2 text-white text-2xl font-normal"
                          onClick={() => setPopupImage(null)}
                        >
                          &times;
                        </button>
                      </div>
                    </div>
                  )}
            {showModal ? <OrderConfirmationModal
                show={showModal}
                onClose={handleCloseModal}
            /> : null}
        </>
    )
}

export default FlahyNeuroPage
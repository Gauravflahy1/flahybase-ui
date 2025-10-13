'use client';
import React, { useState, useEffect } from 'react'
import '../../landingPage.css'


import ClarityTestProcess from '@/components/life/ClarityTestProcess'
import BroadCategory from '@/components/neuro/BroadCategory'
import IntendedNeuro from '@/components/neuro/IntendedNeuro'
import RequestAppointment from '@/components/clarity/RequestAppointment'

import Image from 'next/image'
import ProductList from '@/components/clarity/ClarityPayment'
import ClarityTestProcessMobile from '@/components/life/ClarityTestProcessMobile'
import { useTranslations } from 'next-intl'
import { useRouter, useSearchParams } from 'next/navigation'
import OrderConfirmationModal from '@/components/CheckoutFlow/OrderConfirmationModal'
import LifeFaq from '@/components/life/LifeFaq';
import PrecisionCare from '@/components/life/PrecisionCare';
import PreciselySusceptibility from '@/components/life/PreciselySusceptibility';
import KnowYourAncestry from '@/components/life/KnowYourAncestry';
import DrugPassport from '@/components/life/DrugPassport';
import Pharmacogenetic from '@/components/life/Pharmacogenetic';
import DrugCategories from '@/components/life/DrugCategories';
import IntendedClarity from '@/components/life/IntendedClarity';
import FlahyClarityReport from '@/components/life/FlahyClarityReport';

const FlahyLifePage = () => {
  const t = useTranslations("landingPage");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const [popupImage, setPopupImage] = useState(null);


  const flahyNeuroProductDetails = {
    id: 1,
    title: "FlahyLife",
    subtitle: "Limitless Health, Personalized",
    priceINR: "15,200",
    shipping: "Free India Shipping",
    features: [
      " Know your ancestry & susceptibility to prevalent conditions like diabetes.",
      "Get your Personal AI to manage your susceptibility for preventing onset and enhancing longevity.",
      "Get your drug passport with drugs and dosages most likely to work for you.",
    ],
  }

  const images = [
    "/life/flahy-banner1.png",
    "/life/flahy-banner2.png",
    "/life/flahy-banner3.png",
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
      <div className="bg-[linear-gradient(to_right,_#88CFCB_,_#F3EFD0_50%)] bg-no-repeat bg-cover bg-center lg:py-[60px] py-[30px]">

        <div className='container flex lg:flex-row flex-col lg:gap-[100px] gap-[34px] items-center justify-between'>
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:w-[59%] w-full">
            {/* Left: Thumbnails (below video on mobile) */}
            <div className="order-2 lg:order-1 flex lg:flex-col flex-row items-center justify-center gap-4 mt-6 lg:mt-0">
              {images.slice(0, 3).map((src, idx) => (
                <Image
                  key={idx}
                  src={src}
                  width={110}
                  height={110}
                  quality={100}
                  alt="flahy-clarity"
                  className="cursor-pointer rounded-full shadow-md hover:scale-105 transition-transform duration-300"
                  onClick={() => setPopupImage(src)}
                />
              ))}
            </div>

            {/* Right: Video + Blue Circle */}
            <div className="order-1 lg:order-2 relative flex items-center justify-center">
              {/* Blue Circle Behind */}
              <div className="absolute rounded-full border-[12px] lg:border-[25px] border-[#2CAEA6] w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[500px] lg:h-[500px] left-0"></div>

              {/* Video — slightly shifted right for overlap */}
              <video
                src="/life/FlahyLifeWomen.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="rounded-full object-cover shadow-xl relative left-[10px] sm:left-[15px] lg:left-[20px] w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[500px] lg:h-[500px]"
              />
            </div>
          </div>


          <div className='lg:w-[40%] w-full'>
            <ProductList product={flahyNeuroProductDetails} />
          </div>
        </div>
      </div>

      <PrecisionCare />
      <PreciselySusceptibility />
      <div className='bg-[#FFE6BE]'>
        <KnowYourAncestry />
      </div>
      
      <DrugPassport />
      <Pharmacogenetic />
      <DrugCategories />
      <FlahyClarityReport />
      <div className="hidden lg:block">
        <ClarityTestProcess />
      </div>

      {/* Mobile & Tablet (<1024px) */}
      <div className="lg:hidden">
        <ClarityTestProcessMobile />
      </div>

      <IntendedClarity />

      <LifeFaq />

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

export default FlahyLifePage
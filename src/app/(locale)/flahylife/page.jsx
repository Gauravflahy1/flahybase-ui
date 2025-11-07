'use client';
import React, { useState, useEffect } from 'react';
import '../../landingPage.css';
import ClarityTestProcess from '@/components/life/ClarityTestProcess';
import Image from 'next/image';
import ProductList from '@/components/clarity/ClarityPayment';
import ClarityTestProcessMobile from '@/components/life/ClarityTestProcessMobile';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import OrderConfirmationModal from '@/components/CheckoutFlow/OrderConfirmationModal';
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
  useEffect(() => {

    document.body.style.background = "#fff";
    document.body.style.backgroundColor = "#fff";
    return () => {

      document.body.style.background = "";
      document.body.style.backgroundColor = "";

    };
  }, []);

  const flahyLifeProductDetails = {
    id: 1,
    title: "FlahyLife",
    subtitle: "Health Decisions, Made Precise ",
    priceINR: "13,135 (Incl. of taxes)",
    shipping: "Free India Shipping",
    features: [
      "Get personalized insights on nutrients, vitamins, and exercise choices tailored to your unique biology for optimal health.",
      "Smart Susceptibility Analysis - Flahy’s AI assesses your body’s unique susceptibilities to prevalent conditions for ranking health priorities and delivering connected health suggestions for 360° wellness.",
      "Know about 45+ drugs and optimal dosages most likely to work for you, spanning pain, inflammation, cardiac, respiratory, digestive health, and stress/anxiety.",
    ],
  };


  const images = [
    "/life/flahy-banner1.png",
    "/life/flahy-banner22.png",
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
      <div className="lg:bg-[url('/life/background-flahylife.webp')] bg-[#FEFAE5] bg-no-repeat bg-cover bg-center lg:py-[60px] py-[20px]">
        <div className='container flex lg:flex-row flex-col lg:gap-[100px] gap-[34px] items-center justify-between'>

          {/* Left Section */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:w-[59%] w-full">

            {/* Thumbnails */}
            <div className="order-2 lg:order-1 flex lg:flex-col flex-row items-center justify-center gap-4 mt-6 lg:mt-0">

              {images.map((src, idx) => (
                <div
                  key={idx}
                  className="w-[87px] h-[87px] sm:w-[90px] sm:h-[90px] md:w-[110px] md:h-[110px] rounded-full overflow-hidden shadow-md cursor-pointer hover:scale-105 transition-transform duration-300"
                  onClick={() => setPopupImage(src)}
                >
                  <Image
                    src={idx === 1 ? "/life/flahy-banner2.svg" : src} // 👈 Use thumbnail only for 2nd image
                    alt={`flahy-life-${idx}`}
                    width={110}
                    height={110}
                    quality={100}
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}

              {/* Video Thumbnail */}
              <div
                className="relative w-[87px] h-[87px] sm:w-[80px] sm:h-[80px] md:w-[110px] md:h-[110px] rounded-full overflow-hidden shadow-md cursor-pointer hover:scale-105 transition-transform duration-300"
                onClick={() => setPopupImage("video")}
              >
                <video
                  src="/life/flahy_life_compressed.mp4"
                  muted
                  loop
                  playsInline
                  poster="/videos/clip-poster2.jpg"
                  className="object-cover w-full h-full rounded-full"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="white"
                    viewBox="0 0 24 24"
                    className="w-8 h-8"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Main Video with Blue Circle */}
            <div className="order-1 lg:order-2 relative flex items-center justify-center">
              <div className="absolute rounded-full border-[12px] lg:border-[25px] border-[#2CAEA6] w-[250px] h-[250px] sm:w-[280px] sm:h-[280px] lg:w-[500px] lg:h-[500px] left-0"></div>

              <video
                src="/life/FlahyLifeWomen_compressed.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="rounded-full object-cover shadow-xl relative left-[10px] sm:left-[15px] lg:left-[20px] w-[250px] h-[250px] sm:w-[280px] sm:h-[280px] lg:w-[500px] lg:h-[500px]"
              />
            </div>
          </div>

          {/* Right Section (Product) */}
          <div className='lg:w-[40%] w-full'>
            <ProductList product={flahyLifeProductDetails} />
          </div>
        </div>
      </div>

      {/* Other Sections */}
      <div id='susceptibility'>
        <PrecisionCare />
      </div>
      <div id="personal-ai">
        <PreciselySusceptibility />
      </div>

      <div className='bg-[#F9F5E1]' id="know-your-ancestry">
        <KnowYourAncestry />
      </div>
      <div id="drug-passport">
        <DrugPassport />
      </div>
      <div id="pharmacogenetic">
        <Pharmacogenetic />
      </div>
      <div id="drug-categories">
        <DrugCategories />
      </div>
      <div id="flahylife-report" >
        <FlahyClarityReport />
      </div>





      <div className="hidden lg:block">
        <ClarityTestProcess />
      </div>
      <div className="lg:hidden" id='flahylife-test-process'>
        <ClarityTestProcessMobile />
      </div>
      <IntendedClarity />
      <div id='faq'>
        <LifeFaq />
      </div>


      {/* Image / Video Modal Popup */}
      {popupImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setPopupImage(null)}
        >
          <div className="relative" onClick={(e) => e.stopPropagation()}>
            {popupImage === "video" ? (
              <video
                src="/life/flahy_life_compressed.mp4"
                autoPlay
                controls
                className="rounded-2xl w-[50vw] max-w-[300px] shadow-2xl"
              />
            ) : (
              <Image
                src={popupImage}
                width={500}
                height={500}
                alt="popup-image"
                className="rounded-full"
              />
            )}
            <button
              className="absolute w-[35px] h-[35px] rounded-full bg-[#000] flex items-center justify-center top-2 right-2 text-white text-2xl font-normal"
              onClick={() => setPopupImage(null)}
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* Order Confirmation Modal */}
      {showModal && (
        <OrderConfirmationModal
          show={showModal}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default FlahyLifePage;

'use client';
import React, { useState, useEffect } from 'react';
import LandingPage from '../landingPage';
import ConditionTest from '@/components/clarity/ConditionsWeTest';
import AccelerateRecovery from '@/components/clarity/AccelerateRecovery';
import GeneticsAi from '@/components/clarity/GeneticsAi';
import ClarityTestProcess from '@/components/clarity/ClarityTestProcess';
import BroadCategory from '@/components/clarity/BroadCategory';
import IntendedClarity from '@/components/clarity/IntendedClarity';
import RequestAppointment from '@/components/clarity/RequestAppointment';
import ClarityFaq from '@/components/clarity/ClarityFaq';
import ClarityReport from '@/components/clarity/ClarityReport';
import ProductList from '@/components/clarity/ClarityPayment';
import ClarityTestProcessMobile from '@/components/clarity/ClarityTestProcessMobile';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import OrderConfirmationModal from '@/components/CheckoutFlow/OrderConfirmationModal';
import { useRouter, useSearchParams } from 'next/navigation';

const FlahyClatrityPage = () => {
  const t = useTranslations("landingPage");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showModal, setShowModal] = useState(false);
  const [popupImage, setPopupImage] = useState(null);

  const flahyClarityProductDetails = {
    shipping: "Free India Shipping",
    features: [
      "Personalized Medication Recommendations & Your Personal AI.",
      "Save Significant Time & Money by Skipping Hit-&-Trial.",
      "Avoid Side Effects with Optimal Medication & Dosage.",
    ],
  };

  const images = [
    "/clarity/clarity-banner-1.webp",
    "/clarity/clarity-banner-2.png",
    "/clarity/clarity-banner-3.png",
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
      <div className="lg:bg-[url('/clarity/hero-banner.png')] bg-[#FEFAE5] bg-no-repeat bg-cover bg-center lg:py-[60px] py-[30px]">
        <div className="container flex lg:flex-row flex-col lg:gap-[100px] gap-[34px] items-center justify-between">
          <div className="flex items-center lg:flex-row flex-col-reverse gap-[30px] lg:w-[59%] w-full">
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
            <Image
              src={"/clarity/clarity-banner-img.webp"}
              width={516}
              height={500}
              alt="flahy-clarity"
              quality={100}
            />
          </div>
          <div className="lg:w-[40%] w-full">
            <ProductList product={flahyClarityProductDetails} />
          </div>
        </div>
      </div>
      <div id="conditions-we-test">
        <ConditionTest />
      </div>
      <div id="how-this-test-helps">
        <AccelerateRecovery />
      </div>
      <div id="clarity-report">
        <ClarityReport />
      </div>
      <div id="personal-ai">
        <GeneticsAi />
      </div>

      <div id="test-process" className="hidden lg:block">
        <ClarityTestProcess />
      </div>

      {/* Mobile & Tablet (<1024px) */}
      <div id="test-process-mobile" className="lg:hidden">
        <ClarityTestProcessMobile />
      </div>

      <div id="broad-categories">
        <BroadCategory />
      </div>
      <div id="benefits">
        <IntendedClarity />
      </div>
      <div id="request-appointment">
        <RequestAppointment />
      </div>
      <div id="faq">
        <ClarityFaq />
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
  );
};

export default FlahyClatrityPage;

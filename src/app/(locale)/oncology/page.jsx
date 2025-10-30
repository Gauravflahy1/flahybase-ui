'use client'
import React, { useEffect, useState } from 'react'
import LandingPage from '../landingPage'
import { useRouter, useSearchParams } from 'next/navigation';
import OrderConfirmationModal from '@/components/CheckoutFlow/OrderConfirmationModal';

const OncologyPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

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
      <LandingPage />
      {showModal ? <OrderConfirmationModal
        show={showModal}
        onClose={handleCloseModal}
      /> : null}
    </>
  )
}

export default OncologyPage
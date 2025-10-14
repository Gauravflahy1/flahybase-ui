'use client'
import React, { useEffect,useState } from 'react'
import '../../../landingPage.css'
import CheckoutLayout from '@/components/CheckoutFlow/ProductCheckoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import { fetchProductDetails } from '@/api/fetchProductDetails'

const FlahyRecoceryCheckout = () => {

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductDetails({
      setProduct,
    });
  }, []);

  return (
    <CheckoutLayout product={product}>
      <StepperPage product={product} />
    </CheckoutLayout>
  )
}

export default FlahyRecoceryCheckout
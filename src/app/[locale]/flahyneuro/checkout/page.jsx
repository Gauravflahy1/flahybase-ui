'use client'
import React, { useState, useEffect } from 'react'
import CheckoutLayout from '@/components/CheckoutFlow/ProductCheckoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import '../../../landingPage.css'
import { fetchProductDetails } from '@/api/fetchProductDetails'


const NeuroCheckout = () => {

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

export default NeuroCheckout
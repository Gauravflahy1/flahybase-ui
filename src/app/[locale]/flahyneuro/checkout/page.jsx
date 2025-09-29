'use client'
import CheckoutLayout from '@/components/CheckoutFlow/checkoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import React, { useEffect } from 'react'
import '../../../landingPage.css'
import { useState } from 'react'
import { fetchProductDetails } from '@/api/fetchProductDetails'


const NeuroCheckout = () => {

  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProductDetails({
      setProduct,
    });
  }, []);
  return (
    <CheckoutLayout product={product} totalAmount={product && product?.amount / 100}>
      <StepperPage product={product} />
    </CheckoutLayout>
  )
}

export default NeuroCheckout
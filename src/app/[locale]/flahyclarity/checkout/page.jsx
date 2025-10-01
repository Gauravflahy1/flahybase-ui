'use client'
import CheckoutLayout from '@/components/CheckoutFlow/ProductCheckoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import React, { useEffect, useState } from 'react'
import '../../../landingPage.css'
import fetchWrapper from '@/api/fetchWrapper'
import { paymentSlugs } from '@/utils/constants'
import { fetchProductDetails } from '@/api/fetchProductDetails'

const ClarityCheckout = () => {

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

export default ClarityCheckout
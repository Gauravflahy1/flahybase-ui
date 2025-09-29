'use client'
import React, { useEffect,useState } from 'react'
import '../../../landingPage.css'
import CheckoutLayout from '@/components/CheckoutFlow/checkoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import { fetchProductDetails } from '@/api/fetchProductDetails'

const NeuroCheckout = () => {

  const [product, setProduct] = useState(null);

  console.log(product,"product")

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
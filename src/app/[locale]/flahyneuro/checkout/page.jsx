import CheckoutLayout from '@/components/CheckoutFlow/checkoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import React from 'react'
import '../../../landingPage.css'


const NeuroCheckout = () => {
  return (
    <CheckoutLayout totalAmount={18880}>
      <StepperPage />
    </CheckoutLayout>
  )
}

export default NeuroCheckout
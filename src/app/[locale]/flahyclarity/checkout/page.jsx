import CheckoutLayout from '@/components/CheckoutFlow/checkoutLayout'
import StepperPage from '@/components/CheckoutFlow/CheckoutStepper'
import React from 'react'

const ClarityCheckout = () => {
  return (
    <CheckoutLayout totalAmount={18880}>
      <StepperPage />
    </CheckoutLayout>
  )
}

export default ClarityCheckout
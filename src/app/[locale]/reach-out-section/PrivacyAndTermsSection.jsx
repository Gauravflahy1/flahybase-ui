import { publicRoutes } from '@/utils/routes'
import Link from 'next/link'
import React from 'react'

const PrivacyAndTermsSection = () => {
    return (
        <p className="text-md text-left text-white font-light">
            FlahyRecovery™ would like to send you information about our products
            and services. You may unsubscribe from these communications at any
            time. By submitting your information, you are agreeing to Natera's 
               
            <span className='px-2'> 
                <Link
                    href={publicRoutes.terms}
                    className="text-white-600 font-semibold hover:text-teal-800"
                    target="_blank"
                >
                    terms of use
                </Link> 
            </span> 
            and  
             <span className='px-2'>
                <Link
                    href={publicRoutes.privacy}
                    className="text-white-600 font-semibold hover:text-teal-800"
                    target="_blank"
                >
                    privacy policy
                </Link>
            </span>
            .
        </p>
    )
}

export default PrivacyAndTermsSection
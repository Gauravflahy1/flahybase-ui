import { publicRoutes } from '@/utils/routes'
import Link from 'next/link'
import React from 'react'

const PrivacyAndTermsSection = () => {
    return (
        <p className="text-sm text-gray-500">
            FlahyRecovery would like to send you information about our products
            and services. You may unsubscribe from these communications at any
            time. By submitting your information, you are agreeing to Nateras
            <Link
                href={publicRoutes.terms}
                className="text-teal-600 underline hover:text-teal-800"
                target="_blank"
            >
                terms of use
            </Link>
            and
            <Link
                href={publicRoutes.privacy}
                className="text-teal-600 underline hover:text-teal-800"
                target="_blank"
            >
                privacy policy
            </Link>
            .
        </p>
    )
}

export default PrivacyAndTermsSection
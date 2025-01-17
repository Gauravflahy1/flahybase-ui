import { publicRoutes } from '@/utils/routes'
import Link from 'next/link'
import React from 'react'
import { useTranslations } from 'next-intl'
const PrivacyAndTermsSection = () => {
    const t = useTranslations("landingPage.reachOut");
    return  <p className="text-md text-left text-white font-light">
    {t("privacyPolicyDescription")}
               
            <span className='px-2'> 
                <Link
                    href={publicRoutes.terms}
                    className="text-white-600 font-semibold hover:text-teal-800"
                    target="_blank"
                >
            {t("terms")}
                </Link> 
            </span> 
    {t("and")}
             <span className='px-2'>
                <Link
                    href={publicRoutes.privacy}
                    className="text-white-600 font-semibold hover:text-teal-800"
                    target="_blank"
                >
            {t("privacyPolicy")}
                </Link>
            </span>
            .
        </p>
}

export default PrivacyAndTermsSection
import { publicRoutes } from '@/utils/routes'
import Link from 'next/link'
import React from 'react'
import { useTranslations } from 'next-intl'
const PrivacyAndTermsSection = () => {
    const t = useTranslations("landingPage.reachOut");
    return <p className="text-md text-left text-white font-light">
        {t("privacyPolicyDescription")}
         <Link
            href={publicRoutes.terms}
            className="text-white-600 font-semibold hover:text-teal-800"
            target="_blank"
        >
           {" "} {t("terms")}{" "}
        </Link>
        {t("and")}
         <Link
            href={publicRoutes.privacy}
            className="text-white-600 font-semibold hover:text-teal-800"
            target="_blank"
        >
            {" "}{t("privacyPolicy")}.</Link>
    </p>
}

export default PrivacyAndTermsSection
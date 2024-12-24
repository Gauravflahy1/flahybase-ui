import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'

const Confidentiality = () => {
    const t = useTranslations('termsAndConditionPage.confidentiality') 
    return (
        <>
            <Heading title={t('title')} />
            <p>{t('content')}</p>
        </>
    )
}

export default Confidentiality

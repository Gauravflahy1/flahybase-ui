import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'

const Miscelleneous = () => {
    const t = useTranslations('termsAndConditionPage.miscellaneous')
    return (
        <>
            <Heading title={t('title')} />
            <p>{t('paragraph')}</p>
            <p>{t('line1')}</p>
            <p>{t('line2')}</p>
            <p>{t('line3')}</p>
            <p>{t('line4')}</p>
            <p>{t('line5')}</p>
        </>
    )
}

export default Miscelleneous

import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const SoftwareProcessing = ({ index }) => {
    const t = useTranslations('privacypolicyPage.softwareProcessing')

    const content = [
        t('patientProcessingDescription'),
        t('labPartnerProcessingDescription'),
        t('websiteProcessingDescription'),
        t('cookiesDescription'),
        t('cookiesIdentificationDescription'),
        t('thirdPartyCookiesDescription')
    ]

    return (
        <>
            <Heading title={t('softwareProcessingTitle')} index={index} />
            <p>{t('softwareProcessingTitle')}</p>
            <ListItem title={t('softwareProcessingTitle')} items={content} />
        </>
    )
}

export default SoftwareProcessing

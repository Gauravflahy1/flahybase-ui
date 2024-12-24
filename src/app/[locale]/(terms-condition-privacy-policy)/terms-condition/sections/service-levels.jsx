import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const ServiceLevels = () => {
    const t = useTranslations('termsAndConditionPage.serviceLevels') // Access the translations for "serviceLevels"

    return (
        <>
            <Heading title={t('title')} />
            <ListItem title={t('title')} items={[
                t('scheduledMaintenance'),
                t('unexpectedDowntime'),
                t('reporting'),
                t('exemptions')
            ]} />
        </>
    )
}

export default ServiceLevels

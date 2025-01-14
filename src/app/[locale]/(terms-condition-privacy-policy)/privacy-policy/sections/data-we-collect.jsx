import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const DataWeCollect = ({index}) => {
    const t = useTranslations('privacypolicyPage.dataWeCollect')

    const patientContent = [
        t('patientTitle'),
        t('patientIdentityData'),
        t('patientContactData'),
        t('patientHealthData'),
        t('patientUsageData'),
        t('patientGovernmentIdentifiers')
    ]

    const partnerContent = [
        t('partnerTitle'),
        t('partnerIdentityData'),
        t('partnerContactData'),
        t('partnerUsageData')
    ]

    return (
        <>
        
            <Heading title={t('dataWeCollectTitle')} index={index} />
            <ListItem title={`patient-${t('dataWeCollectTitle')}`} items={patientContent} />
            <ListItem title={`partner-${t('dataWeCollectTitle')}`} items={partnerContent} />
        </>
    )
}

export default DataWeCollect

import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'

const ModificationOfSoftware = () => {
    const t = useTranslations('termsAndConditionPage.modificationOfSoftware')

    return (
        <>
            <Heading title={t('title')} />
            <p>{t('content')}</p>
        </>
    )
}

export default ModificationOfSoftware

import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const LegalRights = () => {
    const t = useTranslations('privacypolicyPage.legalRights')

    const content = [
        t('legalRightsDescription1'),
        t('legalRightsDescription2')
    ]

    return (
        <>
            <Heading title={t('legalRightsTitle')} />
            <ListItem title={t('legalRightsTitle')} items={content} />
        </>
    )
}

export default LegalRights

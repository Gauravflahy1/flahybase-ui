import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const LegalRights = ({index}) => {
    const t = useTranslations('privacypolicyPage.legalRights')

    const content = [
        t('legalRightsDescription1'),
        t('legalRightsDescription2')
    ]

    return (
        <>
            <Heading title={t('legalRightsTitle')} index={index} />
            <ListItem title={t('legalRightsTitle')} items={content} />
        </>
    )
}

export default LegalRights

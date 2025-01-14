import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const Introduction = ({ index }) => {
    const t = useTranslations('privacypolicyPage.introduction')

    const content = [
        t('privacyPolicy'),
        t('capitalizedTerms'),
        t('dataPrivacy'),
        t('diagnosticTool')
    ]

    return (
        <>
            <Heading title={t('introductionTitle')} index={index} />
            <ListItem title={t('introductionTitle')} items={content} />
        </>
    )
}

export default Introduction

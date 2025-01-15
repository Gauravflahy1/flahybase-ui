import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const DataRetention = ({index}) => {
    const t = useTranslations('privacypolicyPage.dataRetention')

    const content = [
        t('dataRetentionDescription1'),
        t('dataRetentionDescription2')
    ]

    return (
        <>
            <Heading title={t('dataRetentionTitle')} index={index} />
            <ListItem title={t('dataRetentionTitle')} items={content} />
        </>
    )
}

export default DataRetention

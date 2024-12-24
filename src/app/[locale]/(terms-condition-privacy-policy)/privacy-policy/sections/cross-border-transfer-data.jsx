import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const CrossBorderTransfer = () => {
    const t = useTranslations('privacypolicyPage.crossBorderTransfer')

    const content = [
        t('crossBorderTransferDescription')
    ]

    return (
        <>
            <Heading title={t('crossBorderTransferTitle')} />
            <ListItem title={t('crossBorderTransferTitle')} items={content} />
        </>
    )
}

export default CrossBorderTransfer

import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const CrossBorderTransfer = ({index}) => {
    const t = useTranslations('privacypolicyPage.crossBorderTransfer')

    const content = [
        t('crossBorderTransferDescription')
    ]

    return (
        <>
            <Heading title={t('crossBorderTransferTitle')} index={index} />
            <ListItem title={t('crossBorderTransferTitle')} items={content} />
        </>
    )
}

export default CrossBorderTransfer

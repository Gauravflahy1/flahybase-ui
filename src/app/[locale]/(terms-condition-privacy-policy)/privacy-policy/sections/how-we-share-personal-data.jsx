import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const HowWeShareData = ({ index }) => {
    const t = useTranslations('privacypolicyPage.howWeShareData')

    const content = [
        t('dataSharingDescription'),
        t('dataSharingLegalDisclosure')
    ]

    return (
        <>
            <Heading title={t('howWeShareYourPersonalDataTitle')} index={index} />
            <ListItem title={t('howWeShareYourPersonalDataTitle')} items={content} />
        </>
    )
}

export default HowWeShareData

import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const BusinessTransitions = ({index}) => {
    const t = useTranslations('privacypolicyPage.businessTransitions')

    const content = [
        t('businessTransitionsDescription')
    ]

    return (
        <>
            <Heading title={t('businessTransitionsTitle')} index={index} />
            <ListItem title={t('businessTransitionsTitle')} items={content} />
        </>
    )
}

export default BusinessTransitions

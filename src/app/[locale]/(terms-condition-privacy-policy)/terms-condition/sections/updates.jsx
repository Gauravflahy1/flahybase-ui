import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'

const Updates = ({ index }) => {
    const t = useTranslations('termsAndConditionPage.updates')

    return (
        <>
                <Heading title={t('title')} index={index}/>
            <p>{t('content')}</p>
        </>
    )
}

export default Updates

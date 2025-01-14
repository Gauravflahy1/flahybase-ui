import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'

const ForceMajeure = ({ index }) => {
    const t = useTranslations('termsAndConditionPage.forceMajeure')

    return (
        <>
            <Heading title={t('title')} index={index} />
            <p className='pl-6'>{t('content')}</p>
        </>
    )
}

export default ForceMajeure

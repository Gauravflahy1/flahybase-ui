import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const Governinglaws = ({ index }) => {
    const t = useTranslations('termsAndConditionPage.governingLaws')
    const content = [
        t('content')
    ]

    return (
        <>
            <Heading title={t('title')} index={index} />
            <div className='pl-6'>
                <p>{t('paragraph')}</p>
                <ListItem title={t('title')} items={content} />
            </div>
        </>
    )
}

export default Governinglaws

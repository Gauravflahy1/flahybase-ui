import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const PersonalDataUse = ({ index }) => {
    const t = useTranslations('privacypolicyPage.personalDataUse')

    const content = [
        t('usePersonalDataDescription'),
        t('generalPurposeIntro'),
        t('purpose1'),
        t('purpose2'),
        t('purpose3'),
        t('purpose4'),
        t('purpose5'),
        t('purpose6'),
        t('purpose7'),
        t('purpose8'),
        t('purpose9'),
        t('purpose10')
    ]

    return (
        <>
            <Heading title={t('howWeUseYourPersonalDataTitle')} index={index} />
            <ListItem title={t('howWeUseYourPersonalDataTitle')} items={content} />
        </>
    )
}

export default PersonalDataUse

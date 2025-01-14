import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const HowWeCollectData = ({ index }) => {
    const t = useTranslations('privacypolicyPage.howWeCollectData')

    const content = [
        t('directInteractions'),
        t('informationThroughLabPartners'),
        t('automaticTechnologies'),
        t('informationAboutDevice')
    ]

    return (
        <>
            <Heading title={t('howWeCollectDataTitle')} index={index} />
            <p>{t('howWeCollectDataTitle')}</p>
            <ListItem title={t('howWeCollectDataTitle')} items={content} />
        </>
    )
}

export default HowWeCollectData

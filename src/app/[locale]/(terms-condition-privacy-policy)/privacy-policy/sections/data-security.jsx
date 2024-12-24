import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const DataSecurity = () => {
    const t = useTranslations('privacypolicyPage.dataSecurity')

    const content = [t('dataSecurityDescription')]

    return (
        <>
            <Heading title={t('dataSecurityTitle')} />
            <ListItem title={t('dataSecurityTitle')} items={content} />
        </>
    )
}

export default DataSecurity

import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const ChangePrivacyPolicy = ({index}) => {
    const t = useTranslations('privacypolicyPage.changePrivacyPolicy')

    const content = [
        t('changePrivacyPolicyDescription1'),
        t('changePrivacyPolicyDescription2')
    ]

    return (
        <>
            <Heading title={t('changePrivacyPolicyTitle')} index={index} />
            <ListItem title={t('changePrivacyPolicyTitle')} items={content} />
        </>
    )
}

export default ChangePrivacyPolicy

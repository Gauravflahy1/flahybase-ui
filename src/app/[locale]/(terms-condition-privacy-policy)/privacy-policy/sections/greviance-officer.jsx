import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const GrevianceOfficer = () => {
    const t = useTranslations('privacypolicyPage.grevianceOfficer')

    const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahybase.com";
    const title = t('grievanceOfficerTitle')
    const content = [
        t('grievanceOfficerDescription', { contactEmail })
    ]

    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
            <p>{t('grievanceOfficerName')}</p>
            <p>{t('grievanceOfficerAddress')}</p>
            <p>
                {t('grievanceOfficerEmail')}
                <a href={`mailto:${contactEmail}`}>
                    <strong className="text-primary">{" "}{contactEmail}</strong>
                </a>
            </p>
        </>
    )
}

export default GrevianceOfficer

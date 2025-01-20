import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from './heading'
import ListItem from './list-items'

const GrevianceOfficer = ({ index }) => {
    const t = useTranslations('privacypolicyPage.grevianceOfficer')

    const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahybase.com";
    const name = process.env.NEXT_PUBLIC_APP_OFFICER_NAME || "Jagjit Singh";
    const address = process.env.NEXT_PUBLIC_APP_OFFICER_ADDRESS || "G03, Plot 3, Sector 26, Chandigarh, India, 160101.";

    const title = t('grievanceOfficerTitle')
    const content = [
        t('grievanceOfficerDescription', { contactEmail })
    ]

    return (
        <>
            <Heading title={title} index={index} />
            <ListItem title={title} items={content} />
            <div className='pl-6'>
                <p>{t('grievanceOfficerName')} {name}</p>
                <p>{t('grievanceOfficerAddress')} {address}</p>
                <p>
                    {t('grievanceOfficerEmail')}
                    <a href={`mailto:${contactEmail}`}>
                        <strong className="text-primary">{" "}{contactEmail}</strong>
                    </a>
                </p>
            </div>
        </>
    )
}

export default GrevianceOfficer

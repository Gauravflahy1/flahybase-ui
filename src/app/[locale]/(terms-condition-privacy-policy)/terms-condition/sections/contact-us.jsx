import React from 'react'
import { useTranslations } from 'next-intl'
import Heading from '../../privacy-policy/sections/heading'

const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahybase.com";

const ContactUs = ({ index }) => {
    const t = useTranslations('termsAndConditionPage.contactUs');

    return (
        <>
            <Heading title={t('title')} index={index} />
            <p className='pl-6'>
                {t('message', { email: contactEmail })}
            </p>
        </>
    )
}

export default ContactUs

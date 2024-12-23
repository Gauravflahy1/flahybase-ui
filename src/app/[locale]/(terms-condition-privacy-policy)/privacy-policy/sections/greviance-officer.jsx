import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const GrevianceOfficer = () => {
    const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahybase.com";
    const title = "GRIEVANCE OFFICER"
    const content = [
        `You may contact us at ${contactEmail} with any enquiry relating to this Policy or an enquiry relating to your personal data (including reviewing or updating). You can also do so by writing to our Grievance Officer at the address provided below:`
    ]
    
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
            <p>
                Name: __
            </p>
            <p>
                Address: __
            </p>
            <p>
                Email Address:: <a href={`mailto:${contactEmail}`}>
                    <strong className="text-primary">{contactEmail}</strong>
                </a>
            </p>
        </>
    )
}

export default GrevianceOfficer
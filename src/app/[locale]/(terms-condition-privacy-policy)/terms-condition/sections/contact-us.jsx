
import React from 'react'
import Heading from '../../privacy-policy/sections/heading'

const contactEmail = process.env.NEXT_PUBLIC_APP_CONTACT_EMAIL || "contact@flahybase.com";

const ContactUs = () => {
    
    const title = "CONTACT US"
    return (
        <>
            <Heading title={title} />
            <p>
                You may contact us with any inquiry relating to these Terms or to our Software by writing to us at {contactEmail}. Any notice or other communication in connection with these Terms shall be in writing in the English language and shall be sufficiently given or served, if delivered or sent to us through email at {contactEmail} or through post at Site 3, Sector 26, Chandigarh, India, 160101.
            </p>

        </>
    )
}

export default ContactUs
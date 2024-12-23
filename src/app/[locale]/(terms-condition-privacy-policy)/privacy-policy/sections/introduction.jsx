import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const Introduction = () => {
    const title = "INTRODUCTION"
    const content = [
        `This Privacy Policy (“Policy”) outlines FLH Technologies Private Limited’s (“FLH”, “we”, “our”, or “us”) practices concerning the storage, use, processing, and disclosure of personal data that (a) has been shared with us by you to avail and access the Software; (b) has been shared with us by Lab Partners with whom you have shared your personal data authorising them to access and use the Software on your behalf; or (c) may be accessed by us through our website (https://www.flahyrecovery.com/).`,
        `Please note that unless specifically defined in this Policy, capitalised terms shall have the same meaning as ascribed to them in our Terms and Conditions that are available at Terms and Conditions (“Terms”). Please read this Policy in consonance with the Terms.`,
        `At FLH, we care about keeping your personal data safe and respecting your privacy. Please read this Policy carefully to understand how we handle personal data.`,
        `We provide an in-vitro diagnostic tool to assist in analysing tumour microenvironment to generate a report indicating the immune activity within the tumour, allowing clinicians to design precise treatments, and improve health outcomes for patients. Where required under applicable laws, we only process your personal data based on the consent that you grant to us or Lab Partners (as the case may be).`
    ]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default Introduction
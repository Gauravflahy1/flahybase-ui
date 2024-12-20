import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const HowWeShareData = () => {
    const title = "HOW WE SHARE YOUR PERSONAL DATA "
    const content = [
        "Your personal data may be shared by us with third parties including financial institutions, vendors, service providers, and business partners, for the purposes detailed in this Policy, or under your consent where required under applicable laws.",
        "We may share data where we are required by law, any court, government agency, or authority to disclose such personal data. Such disclosures are made in good faith and belief that it is reasonably necessary to do so for enforcing this Policy or the Terms, or in order to comply with any applicable laws and regulations."
    ]

    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default HowWeShareData
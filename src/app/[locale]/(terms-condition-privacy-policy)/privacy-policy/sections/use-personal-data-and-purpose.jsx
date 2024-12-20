import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const PersonalDataUse = () => {
    const title = "HOW WE USE YOUR PERSONAL DATA AND FOR WHAT PURPOSES"
    const content = [
        "We will only use your personal data in accordance with applicable laws. Most commonly, we will use your personal data to provide you services in relation to the Software, to meet our contractual obligations with Lab Partners with whom you have shared your personal data, or where we need to comply with a legal obligation.",
        "In general, we will not use or disclose personal data except in accordance with the following purposes or activities to:",
        "perform our obligations with you in relation to the Software;",
        "perform our obligations that arise out of the arrangement we have entered into with Lab Partners in connection with you;",
        "administer and protect our business and the Software, including troubleshooting, data analysis, system testing, and performing internal operations;",
        "monitor trends so we can improve the Software;",
        "get appropriate regulatory approvals, improve our business and delivery models;",
        "enforce our Terms;",
        "respond to court orders, establish or exercise our legal rights, or defend ourselves against legal claims and detect, respond to and recover from cybersecurity incidents;",
        "investigate, prevent, and take action against illegal or suspected fraud and conduct forensic audits;",
        "address your grievances, feedback, or inquiries;",
        "ensure compliance with applicable laws."
    ]
    
    
    
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default PersonalDataUse
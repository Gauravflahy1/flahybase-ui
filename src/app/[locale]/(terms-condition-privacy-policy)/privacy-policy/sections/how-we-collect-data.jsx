import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const HowWeCollectData = () => {
    const title = "HOW WE COLLECT DATA ABOUT YOU"
    const content = [
        "Direct Interactions: We collect data directly from you if and when you provide it to us to avail our Software or our website, or through any other interaction with our team.",
        "Information through Lab Partners: We receive your data from Lab Partners with whom you share your data to avail our Service or to access and use the Software.",
        "Automatic Technologies or Interactions: As you use, interact with, and navigate the Software, we will automatically collect data about your usage patterns. We collect this data by using server logs and other similar technologies.",
        "Information we collect about you and your device: Each time you visit our website, we automatically collect computer metadata through the use of cookies and other similar technologies to provide, improve, and maintain the Website."
    ]
    
    return (
        <>
            <Heading title={title} />
            <p>We use different methods to collect data from and about you including:</p>
            <ListItem title={title} items={content} />
        </>
    )
}

export default HowWeCollectData
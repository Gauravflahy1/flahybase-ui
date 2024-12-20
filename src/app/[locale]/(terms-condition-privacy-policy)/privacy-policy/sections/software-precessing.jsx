import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const SoftwareProcessing = () => {
    const title = "SOFTWARE AND WEBSITE PROCESSING "
    const content = [
        "If you are a patient, we process the personal data that you or Lab Partners choose to provide us to (i) enable your access to the Software by registering your profile with the Software; (ii) enable the use of a Software feature or for reporting a problem with the Software; and (iii) provide you with the diagnostic reports.",
        "If you are a staff of Lab Partner, we process your personal data to (i) enable your access to the Software by registering your profile with the Software; and (ii) enable the use of a Software feature or for reporting a problem with the Software.",
        "If you visit our website: We automatically collect personal data including device and usage data through cookies and other similar technologies.",
        "Cookies are small data files that are stored on your device. We use cookies and other tracking technologies to distinguish you from other individuals and to remember your preferences. This helps us provide you with a good experience and also allows us to improve the Platform.",
        "We identify you by way of using cookies. The cookies shall not provide access to data in your device such as email addresses or any other data that can be traced to you personally. The data collected by way of cookies will allow us to provide you with a tailored and user-friendly experience. The cookies shall enable access to certain features of the Platform in connection with you. Most devices can be set to notify you when you receive a cookie or prevent cookies from being sent. If you prevent cookies from being sent, it may limit the functionality that we can provide on the Platform in connection with you.",
        "Additionally, you may encounter cookies or other similar technologies on certain pages of the Platform that are placed by third parties. We do not control the use of cookies by such third parties."
    ]

    return (
        <>
            <Heading title={title} />
            <p>Software Processing:</p>
            <ListItem title={title} items={content} />
        </>
    )
}

export default SoftwareProcessing
import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const ServiceLevels = () => {
    const title = "SERVICE LEVELS"
    const content = [
        "Scheduled Maintenance: FLH reserves, solely at its discretion, the right to make the Software unavailable for access for up to [__] hours per week for scheduled maintenance and such downtime shall not be counted against any availability specified in Clause 10(b).",
        "Unexpected Downtime: Beyond the aforementioned scheduled maintenance, FLH will use commercially reasonable efforts to ensure that the Software shall be available with a minimum of [__] uptime, wherein the monthly availability average is calculated based upon total outage time in a given year.",
        "Reporting: You agree to report any unscheduled system downtime and any error, bug, or defect in the Software to [__] immediately upon becoming aware or receiving notice of such system downtime, error, bug, or defect.",
        "The provisions of this clause shall not apply to any performance issues (i) caused by factors or circumstances outside of FLH’s reasonable control, including the conditions detailed in Clause 14; (ii) that result from your equipment or third party equipment, or both; (iii) that result from cloud service providers, or their equipment or services; (iv) caused by the termination of your access to the Software pursuant to FLH’s rights under these Terms; or (v) caused by misuse of the Software, including use of the Software in breach of these Terms, or other than in accordance with instructions that FLH may provide from time to time."
    ]

    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default ServiceLevels
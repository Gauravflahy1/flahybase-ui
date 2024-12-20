import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const DataWeCollect = () => {
    const title = "THE DATA WE COLLECT ABOUT YOU"
    const patientContent = [
        "If you are a Patient: We may process the following personal data about you:",
        "Identity Data: This includes data such as your first and last name, email, date of birth, gender, title, address and identification documents.",
        "Contact Data: This includes data such as your phone number, and email address.",
        "Health Data: This includes data such as your genetic information, DNA information, pathology reports and other test reports and treatment plans.",
        "Usage Data: This includes the data relating to how the Software or our website is being used, for how long it is used, and when it is used.",
        "Government Identifiers: This includes information such as Aadhaar numbers, PAN numbers, or other such government-issued identifiers that would help us provide our services.",
    ]
    const partnerContent = [
        "If You are Staff of a Lab Partner: We may process the following personal data about you.",
        "Identity Data: This includes data such as your first and last name, email, date of birth, gender, title, address and identification documents.",
        "Contact Data: This includes data such as your phone number, and email address.",
        "Usage Data: This includes the data relating to how the Software or our website is being used, for how long it is used, and when it is used.",
    ]
    return (
        <>
            <Heading title={title} />
            <ListItem title={`patient-${title}`} items={patientContent} />
            <ListItem title={`partner-${title}`}items={partnerContent} />
        </>
    )
}

export default DataWeCollect
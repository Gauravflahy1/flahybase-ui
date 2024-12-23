import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const Reports = () => {
    const title = "REPORTS"
    const content = [
        "The Software allows you to upload medical data and genetic information of patients (“Patient Data”), and generate reports based on such data (“Reports”). You shall have sole ownership over the Reports generated through the Software.",
        "The Report is generated within a specific timeframe known as the turnaround time (“TAT”). However, the actual TAT may differ based on the complexity of the analysis required and Patient Data provided. We cannot be held liable for any delays that occur beyond the mentioned TAT.",
        "The Report is intended solely for informational purposes and shall not be construed as a medical certificate, medical laboratory report, or diagnostic report. This Report is not a substitute for professional medical advice, and a qualified healthcare professional should be consulted for comprehensive evaluation.",
        "You grant FLH a non-exclusive, worldwide, perpetual, irrevocable, transferable, sublicensable, and royalty-free licence to (i) use, analyse, publish, display, store, host, communicate, distribute, make available, modify, adapt, translate, and create derivative works of the Patient Data for the purpose of providing Reports and other services as agreed between the parties from time to time; and (ii) use Patient Data for analytics, development, machine learning and other business purposes.",
        "The Software allows you to download Reports only in formats specified by FLH."
      ]
      
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default Reports
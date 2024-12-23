import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const TheSoftware = () => {
    const title = "THE SOFTWARE"
    const content = [
        "The Software is an artificial intelligence-enabled in-vitro diagnostic tool to assist in analysing tumour microenvironment to generate a report indicating the immune activity within a tumour, allowing clinicians to design precise treatments and improve health outcomes for patients.",
        "To use the Software, you will have to complete the registration and the sign on process on FlahyRecovery’s website. FLH reserves the right to offer its users with free trials and evaluation products. These Terms shall also apply for free trials or evaluation products.",
        "You are responsible and liable for all activities that take place on or through the Software. FLH is not liable for any unauthorised access to the Software, including but not limited to hacking and security breaches. FLH reserves, at its sole discretion, the right to revoke your use of the Software if it is of the opinion that the Software is being used by an unauthorised party or in an unauthorised manner."
    ]
    return (
        <div className='pt-4'>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </div>
    )
}

export default TheSoftware
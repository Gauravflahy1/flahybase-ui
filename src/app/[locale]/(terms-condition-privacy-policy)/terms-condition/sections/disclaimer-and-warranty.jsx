import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const DisclaimersAndWarranties = () => {
    const title = "DISCLAIMERS AND WARRANTIES"
    const content = [
        "FLH does not recommend, endorse, or make any representation about the efficacy, appropriateness or suitability of any Patient Data that is uploaded on the Software and disclaims all liabilities or warranties arising out of or in connection with any Patient Data.",
        "The Software is provided on an “as is” and “as available” basis. FLH does not warrant that the operation of the Software will be uninterrupted or error-free or that the functions contained in the Software will meet your requirements.",
        "FLH does not warrant or represent that the Software will be compatible with any third-party hardware or software. It shall be your responsibility to ensure compatibility of the Software prior to the use.",
        "To the fullest extent permissible under applicable law, FLH expressly disclaims all warranties of any kind, express or implied, arising out of the Software, including warranties of merchantability, fitness for a particular purpose, satisfactory quality, accuracy, title and non-infringement, compatibility, applicability, usability, appropriateness, and any warranty that may arise out of the course of performance, course of dealing, or usage of trade.",
        "You hereby accept full responsibility for any consequences that may arise from your use of the Software, and expressly agree and acknowledge that FLH shall have no liability with respect to the Software.",
        "To the fullest extent permissible by law, FLH disclaims all liability to you for any loss or damage arising out of or due to:",
        "your use of, inability to use, or availability or unavailability of the Software or any part thereof;",
        "the Software being infected with any malicious code or viruses; or",
        "the failure of the Software to remain operational for any period of time."
    ]

    return (
        <>
            <Heading title={title} />
            <p>
                You agree that your use of the Software is at your sole risk.
            </p>
            <ListItem title={title} items={content} />
        </>
    )
}

export default DisclaimersAndWarranties
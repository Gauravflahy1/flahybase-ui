import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const YourResponsibility = () => {
    const title = "YOUR RESPONSIBILITIES"
    const content = [
        "you have consented to processing your personal data;",
        "you are solely responsible for all activities that occur on or through the Software; and",
        "you are solely responsible for the accuracy, correctness and completeness of the Patient Data that you provide to us.",
        "If you are a Lab Partner, you represent and warrant that:",
        "you own and have obtained all necessary permissions and consents under applicable laws, including data protection laws to provide and upload Patient Data on the Software and to grant the licences under these Terms;",
        "you are solely responsible for the accuracy, correctness and completeness of the Patient Data that you provide to us;",
        "you are solely responsible for all activities that occur on or through the Software;",
        "the Patient Data does not and shall not violate your obligations or responsibilities under other agreements;",
        "the Patient Data does not and shall not violate, or infringe any applicable laws; and",
        "the Patient Data shall not misappropriate or violate any third-party rights.",
        "You shall not use the Software in any manner except as expressly permitted in these Terms. Without limiting the generality of the preceding sentence, you shall not:",
        "infringe any proprietary rights, including but not limited to copyrights, patents, trademarks, or trade secrets, belonging to us, or any third party;",
        "except as may be provided hereunder, access, use, distribute, modify, reverse engineer, create any derivative works, sell, rent, use artificial intelligence or other such tools, or license the Software or any portion thereof;",
        "use the Software to transmit any data or send or upload any material that contains viruses, Trojan horses, worms, time-bombs, cancelbots, keystroke loggers, spyware, adware, or any other harmful programmes or similar computer code designed to adversely affect the operation of any computer software or hardware;",
        "circumvent, disable or otherwise interfere with any security related features of the Software or jeopardise or prejudice the operation, quality or integrity of the Software;",
        "make any back-ups or archival copies of the Software or any part thereof; or",
        "violate applicable laws in any manner.",
        "You shall obtain and maintain at your own expense all the necessary computer hardware, software, modems, connections to the Internet, and other items required for the access to and use of the Software.",
        "You agree to upgrade your hardware and systems for smooth access of the Software as and when required in order to be compatible with the upgraded version of the Software, if any.",
        "You shall cooperate with FLH in developing and sharing testimonials, anonymous case studies, marketing materials, return-on-investment calculations, and measurement criteria for the value, benefits, and cost savings derived from the Software. You agree to make available all such content to FLH as mutually agreed between you and FLH in writing.",
        "FLH may request you to submit suggestions and other feedback, including bug reports, relating to the Software from time to time (“Feedback”). You grant FLH the right to freely use, copy, disclose, create derivative works on, publish, display, distribute, and exploit the Feedback without any payment of royalty, acknowledgement, prior consent, or any other form of restriction arising out of your intellectual property rights.",
        "You shall extend full cooperation, at your cost, to FLH in its defence of any proceedings that may be initiated against it due to a breach of your obligations or covenants under these Terms."
    ]


    return (
        <>
            <Heading title={title} />
            <p>
                If you are a patient, you represent and warrant that:
            </p>
            <ListItem title={title} items={content} />
        </>
    )
}

export default YourResponsibility
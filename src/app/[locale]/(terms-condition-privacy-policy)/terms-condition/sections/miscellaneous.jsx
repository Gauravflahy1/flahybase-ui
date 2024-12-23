import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const Miscelleneous = () => {
    const title = "MISCELLANEOUS"
    const content = [
        "Modification: FLH reserves the right at any time to modify these Terms and to add new or additional terms or conditions related to your use of the Software. Such modifications and additional terms and conditions will be communicated to you and, unless expressly rejected (in which case these Terms shall terminate), will be effective immediately and will be incorporated into these Terms. In the event, that you refuse to accept such changes, please do not use the website or the Software, or download Reports from the Software.",
        "Relationship: Nothing contained in these Terms creates any agency, partnership, or other form of joint enterprise between FLH and you.",
        "Severability: If any clause of these Terms is determined by any court or other competent authority to be unlawful or unenforceable, the other clauses of these Terms will continue in effect. If any unlawful or unenforceable clause would become lawful or enforceable if part of it were deleted, that part will be deemed to be deleted, and the rest of the clause will continue in effect (unless that would contradict the clear intention of the clause, in which case the entirety of the relevant clause will be deemed to be deleted).",
        "Assignment: You shall not assign your rights or obligations hereunder to your affiliates or any third party without FLH’s prior written consent. FLH may assign its rights or obligations to any third party without your consent or any prior notice to you.",
        "Third Party Rights: No third party shall have any rights to enforce any terms contained herein."
    ]

    return (
        <>
            <Heading title={title} />
            <p>
                These Terms shall be governed, interpreted, and construed in accordance with the laws of India. Subject to the dispute resolution provisions hereunder, the courts in New Delhi, India shall have exclusive jurisdiction in connection with any dispute arising out of these Terms.
            </p>
            <ListItem title={title} items={content} />
        </>
    )
}

export default Miscelleneous
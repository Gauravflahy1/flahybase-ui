

import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const TermAndTermination = () => {
    const title = "TERM AND TERMINATION"
    const content = [
        "These Terms shall remain in effect (i) unless terminated in accordance with the terms hereunder; or (ii) if you are a Lab Partner, until the expiry or the termination of the Agreement.",
        "Termination for Convenience: FLH may terminate these Terms at any time by providing a prior written notice of 30 (Thirty) days to you.",
        "Termination for Cause: Without prejudice to any of its rights or remedies, FLH may at any time terminate these Terms with immediate effect by giving written notice to the other party if (i) you commit a breach of any provision of these Terms and (if such breach is remediable) fails to remedy that breach within 30 (Thirty) days after being notified in writing to do so; or (ii) you are dissolved, wound-up, surrenders its charter documents, files a petition for bankruptcy, makes a proposal to its creditors, or has a receiving order made against it.",
        "Upon termination of these terms and conditions:",
        "you shall not be permitted to use the Software, and you agree to provide reasonable assistance to FLH and its personnel for disconnecting the Software from your company systems;",
        "these Terms shall terminate, except for those clauses that expressly or are intended to survive termination or expiry."
      ]
      
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default TermAndTermination
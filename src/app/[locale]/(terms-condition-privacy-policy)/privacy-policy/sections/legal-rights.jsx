import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const LegalRights = () => {
    const title = "YOUR LEGAL RIGHTS "
    const content = [
        "Under certain circumstances and subject to applicable laws and the Terms, you may have certain rights in respect of your personal data such as the right to review and correct your personal data, or revoke or deny consent.",
        "If you wish to exercise any of the rights set out above, please write an email to the Grievance Officer, whose details are mentioned in Section 13 of this Policy. "]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default LegalRights
import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const ChangePrivacyPolicy = () => {
    const title = "CHANGE IN PRIVACY POLICY "
    const content = [
        "We keep our Policy under regular review and may amend it from time to time, at our sole discretion.",
        "The terms of this Policy may change and if they do, these changes will be posted on this page and, where required by applicable laws, notified to you."]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default ChangePrivacyPolicy
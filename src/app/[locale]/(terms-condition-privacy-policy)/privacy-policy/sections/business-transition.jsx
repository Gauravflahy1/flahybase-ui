import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const BusinessTransitions = () => {
    const title = "BUSINESS TRANSITIONS"
    const content = [
        "You agree and acknowledge that in the event we go through a business transition, such as a merger, acquisition by another organisation, or sale of all or a portion of our assets, your personal data may be among the assets transferred. "]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default BusinessTransitions
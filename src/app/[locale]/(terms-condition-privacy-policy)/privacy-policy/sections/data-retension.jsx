import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const DataRetention = () => {
    const title = "DATA RETENTION AND DESTRUCTION "
    const content = [
        "We will only retain your personal data for as long as reasonably necessary to fulfil the purposes we collected it for, including for the purposes of satisfying any legal, regulatory, or reporting requirements. We may retain your personal data for a longer period in the event of a complaint or if we reasonably believe there is a prospect of litigation with respect to our relationship with you.",
        "Upon completion of the retention period for each category of personal data as described above, we shall delete or destroy, to the extent technically possible, personal data in our possession or control, or render the personal data into anonymised data, so that it no longer constitutes personal data, in which case we may use this information indefinitely without further notice to you."]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default DataRetention
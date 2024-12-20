import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const CrossBorderTransfer = () => {
    const title = "CROSS-BORDER TRANSFERS OF PERSONAL DATA "
    const content = [
        "The personal data that we process will be stored in India, unless it is necessary to transfer the data to countries other than India to better serve the use of the Software. Where applicable law permits such transfer, we rely on consent to transfer such data. "]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default CrossBorderTransfer
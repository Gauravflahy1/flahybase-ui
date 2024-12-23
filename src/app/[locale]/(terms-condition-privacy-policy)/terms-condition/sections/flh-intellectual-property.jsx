import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const IntellectualProperty = () => {
    const title = "FLH’s INTELLECTUAL PROPERTY"
    const content = [
        "All rights, title, and interest in and to the Software, including all intellectual property rights arising out of the Software, are owned by or otherwise licensed to FLH. Subject to your compliance with these Terms, FLH grants you a non-exclusive, non-transferable, non-sublicensable, royalty-free, revocable, and limited licence to use the Software in accordance with its features.",
        "Except as stated in these Terms, nothing in these Terms should be construed as conferring any right in or license to FLH’s or any third party’s intellectual property rights."
      ]
      
      
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default IntellectualProperty
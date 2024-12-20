import React from 'react'
import Heading from './heading'
import ListItem from './list-items'

const DataSecurity = () => {
    const title = "DATA SECURITY"
    const content = [
        "We implement adequate security measures to protect your personal data from unauthorised access and such security measures are in compliance with the security practices and procedures as prescribed under applicable law. "]
    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default DataSecurity
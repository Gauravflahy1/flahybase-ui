import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const Governinglaws = () => {
    const title = "GOVERNING LAW AND DISPUTE RESOLUTION"
    const content = [
        "Any disputes or differences arising out of these Terms shall be resolved by arbitration in accordance with the Arbitration and Conciliation Act, 1996, and rules made thereunder as amended from time to time and incorporated hereunder by reference. The arbitral tribunal shall consist of 1 (One) arbitrator mutually appointed by the parties. The seat and venue of arbitration shall be New Delhi, India. Each party shall bear its own costs in relation to any dispute."]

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

export default Governinglaws
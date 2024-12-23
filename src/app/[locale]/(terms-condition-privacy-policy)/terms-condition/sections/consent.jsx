import React from 'react'
import Heading from '../../privacy-policy/sections/heading'
import ListItem from '../../privacy-policy/sections/list-items'

const Consent = () => {
    const title = "CONSENT TO USE DATA "
    const content = [
        "FLH may in accordance with its Privacy Policy use information and data pertaining to the use of the Software for analytics, trends’ identification and other internal business purposes to further enhance the effectiveness and efficiency of the Software.",
        "You hereby expressly authorise FLH to disclose any and all information relating to you in FLH’s possession to any law enforcement or other government officials, if FLH believes it is necessary or appropriate in connection with the investigation or resolution of possible crimes, including but not limited to your identity, information provided by you, your banking information, and your correspondence details. You further understand that FLH might be directed to disclose any such information if required by any judicial order, law, regulation or valid governmental request.",
        "If you are a Lab Partner, you acknowledge and warrant that you have obtained all necessary, desirable, and adequate consents for us to process personal data in relation to patients."
    ]

    return (
        <>
            <Heading title={title} />
            <ListItem title={title} items={content} />
        </>
    )
}

export default Consent
import Image from "next/image";
import { useState } from "react";

const Accordion = ({ heading, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="rounded-[10px] border border-[#0046771A] lg:py-6 py-5 lg:px-7 px-4 accordian-faq">
            <button
                className="flex justify-between items-center w-full text-left"
            >
                <span className="text-base font-semibold text-[#2CAEA6] lg:w-100 w-[90%]">{heading}</span>
                <span className="text-xl" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ?
                        <Image
                            width={22}
                            height={22}
                            src='/images/accordian-open-icon.svg'
                            alt='Add Report'
                        />
                        :
                        <Image
                            width={22}
                            height={22}
                            src='/images/accordian-close-icon.svg'
                            alt='Add Report'
                        />}
                </span>
            </button>
            {isOpen && <p className="pt-[10px] text-[#425563]  text-left">{content}</p>}
        </div>
    );
};

export default Accordion;

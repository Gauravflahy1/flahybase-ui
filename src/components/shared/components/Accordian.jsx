import Image from "next/image";
import { useState } from "react";

const Accordion = ({ heading, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border">
            <button
                className="flex justify-between items-center w-full py-4 text-left"
            >
                <span className="text-lg font-medium">{heading}</span>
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
            {isOpen && <p className="py-2 text-gray-600">{content}</p>}
        </div>
    );
};

export default Accordion;

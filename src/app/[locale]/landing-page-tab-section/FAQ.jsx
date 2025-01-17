import Accordion from '@/components/shared/components/Accordian';
import React, { useState } from 'react'

const FAQ = () => {
    const [activeTab, setActiveTab] = useState("general");

    const tabs = [
        { id: "general", label: "General" },
        { id: "reports", label: "Reports" },
        { id: "ordering", label: "Ordering & Logistics" },
        { id: "billing", label: "Billing" },
    ];

    const data = {
        general: [
            {
                heading: "How does FlahyRecovery™ inform clinical management?",
                content: "Flahybase is an immune subtyping assay for solid tumors that assess the tumor microenvironment from the immunological standpoint. The subtype results are informative of how the tumor is progressing in the body and if the immune system is responding to it. This informs clinical management."
            },
            {
                heading: "What is needed for the FlahyRecovery™ test?",
                content: "The tissue sample/specimen in FFPE form. These are also known as tissue blocks."
            },
            {
                heading: "How is FlahyRecovery™ different from a DNA sequencing-based test?",
                content: "FlahyRecovery™ utilizes targeted RNA sequencing versus DNA sequencing which looks at the DNA. As RNA is the instruction set for gene expression, focusing on it gives a clear picture of the tumor microenvironment from an immunological standpoint."
            },
            {
                heading: "What is the turnaround time?",
                content: "The turnaround time is 2-3 weeks and will be 2 weeks for most cases."
            },
            {
                heading: "When is the ideal time to order the FlahyRecovery™ test?",
                content: "The ideal time is right after a cancer diagnosis, or right after the surgical removal of the tumor tissue."
            }
        ],
        reports: [
            {
                heading: "How will I receive the FlahyRecovery™ Report?",
                content: "The FlahyRecovery™ report will be delivered via the FlahyRecovery™ web application. Users will receive a notification on their mobile number/email once their report is ready. The report will show up on the user dashboard upon login. You can then share the report with your clinician/oncologist."
            }
        ],
        ordering: [
            {
                heading: "How to order FlahyRecovery™?",
                content: "You can order FlahyRecovery™ by filling in the order form. A Flahy associate will then reach out to you and guide you on the simple process, which involves connecting you to our diagnostic lab partner that is nearest to your location."
            },
            {
                heading: "Will I have to ship the specimen?",
                content: "There is no need for you to send the specimen to us. Flahy or our diagnostic lab partners will handle the logistics from and to the medical center that is housing your specimen."
            }
        ],
        billing: [
            {
                heading: "How to pay for FlahyRecovery™?",
                content: "Flahy does not accept direct payments for FlahyRecovery™. You would pay directly to our lab partner that would be handling your FlahyRecovery™ order. A Flahy associate will guide you on that."
            }
        ]
    };
    return (
        <div className='bg-white flahy-faq-section lg:py-[50px] py-[30px]'>
            <div className="container">
                <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 text-left pb-10 relative'>
                FlahyRecovery™ Frequently Asked Questions
                </h2>
                <div className='grid grid-cols-12 lg:gap-0 gap-5'>
                    <div className="lg:col-span-3 col-span-12 flex items-start flex-col">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={` py-2 font-medium text-[13px] uppercase ${activeTab === tab.id
                                    ? "text-[#1D252D]"
                                    : "text-[#7B8892]"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <div className='col-span-1 lg:block hidden'></div>
                    <div className=" lg:col-span-8 col-span-12 flex flex-col gap-5">
                        {data[activeTab].map((item, index) => (
                            <Accordion key={`accordian-${index}`} heading={item.heading} content={item.content} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FAQ
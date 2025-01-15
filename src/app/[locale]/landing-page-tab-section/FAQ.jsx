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
                heading: "How does FlahyRecovery inform clinical management?",
                content:
                    "FlahyRecovery™ is a personalized, tumor-informed assay optimized to detect circulating tumor DNA (ctDNA)...",
            },
            {
                heading: "What is needed for the FlahyRecovery test?",
                content: "A blood sample is required for the FlahyRecovery test...",
            }, {
                heading: "How does FlahyRecovery inform clinical management?",
                content:
                    "FlahyRecovery™ is a personalized, tumor-informed assay optimized to detect circulating tumor DNA (ctDNA)...",
            },
            {
                heading: "What is needed for the FlahyRecovery test?",
                content: "A blood sample is required for the FlahyRecovery test...",
            },
        ],
        reports: [
            {
                heading: "How do I access the test reports?",
                content: "Test reports are available on the FlahyRecovery portal...",
            }, {
                heading: "How does FlahyRecovery inform clinical management?",
                content:
                    "FlahyRecovery™ is a personalized, tumor-informed assay optimized to detect circulating tumor DNA (ctDNA)...",
            },
            {
                heading: "What is needed for the FlahyRecovery test?",
                content: "A blood sample is required for the FlahyRecovery test...",
            },
        ],
        ordering: [
            {
                heading: "What is the ordering process?",
                content: "You can place orders via the FlahyRecovery platform...",
            },
            {
                heading: "How does FlahyRecovery inform clinical management?",
                content:
                    "FlahyRecovery™ is a personalized, tumor-informed assay optimized to detect circulating tumor DNA (ctDNA)...",
            },
            {
                heading: "What is needed for the FlahyRecovery test?",
                content: "A blood sample is required for the FlahyRecovery test...",
            },
        ],
        billing: [
            {
                heading: "What are the billing options?",
                content: "Billing options include insurance, direct payment...",
            },
            {
                heading: "How does FlahyRecovery inform clinical management?",
                content:
                    "FlahyRecovery™ is a personalized, tumor-informed assay optimized to detect circulating tumor DNA (ctDNA)...",
            },
            {
                heading: "What is needed for the FlahyRecovery test?",
                content: "A blood sample is required for the FlahyRecovery test...",
            },
        ],
    };
    return (
        <div>
            <p>
                FlahyRecovery™ Frequently Asked Questions
            </p>
            <div className="w-full p-4">
                <div className='flex w-full'>
                    <div className="flex items-start flex-col">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-4 py-2 font-medium ${activeTab === tab.id
                                    ? "font-extrabold"
                                    : "font-light"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <div className="mt-4 flex-grow">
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
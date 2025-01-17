import Accordion from '@/components/shared/components/Accordian';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react'

const FAQ = () => {
    const t = useTranslations('landingPage.faq');
    const tabT = useTranslations('landingPage.tabs');
    const [activeTab, setActiveTab] = useState("general");

    const tabs = [
        { id: "general", label: t('general.label') },
        { id: "reports", label: t('reports.label') },
        { id: "ordering", label: t('ordering.label') },
        { id: "billing", label: t('billing.label') },
    ];

    const data = {
        general: [
            {
                heading: t('general.heading1'),
                content: t('general.content1'),
            },
            {
                heading: t('general.heading2'),
                content: t('general.content2'),
            },
            {
                heading: t('general.heading3'),
                content: t('general.content3'),
            },
            {
                heading: t('general.heading4'),
                content: t('general.content4'),
            },
            {
                heading: t('general.heading5'),
                content: t('general.content5'),
            }
        ],
        reports: [
            {
                heading: t('reports.heading1'),
                content: t('reports.content1'),
            }
        ],
        ordering: [
            {
                heading: t('ordering.heading1'),
                content: t('ordering.content1'),
            },
            {
                heading: t('ordering.heading2'),
                content: t('ordering.content2'),
            }
        ],
        billing: [
            {
                heading: t('billing.heading1'),
                content: t('billing.content1'),
            }
        ]
    };
    return (
        <div className='bg-white flahy-faq-section lg:py-[50px] py-[30px]'>
            <div className="container">
                <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 text-left pb-10 relative'>
                    {t('heading')}
                </h2>
                <div className='grid grid-cols-12 lg:gap-0 gap-5'>
                    <div className="lg:col-span-3 col-span-12 flex items-start flex-col">
                        <p className='text-[#2CAEA6] text-sm md:hidden block font-medium'>{tabT("filterTopic")}</p>
                        <select className='md:hidden block focus:outline-none w-full border-b border-[#D5D5D5] py-[18px] font-medium text-[#1D252D]' onChange={(e) => setActiveTab(e.target.value)}>
                            {tabs.map((tab, index) => (
                                <option key={`faq-tab-${index}`} value={tab.id}>{tab.label}</option>
                            ))}
                        </select>
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`hidden md:block py-2 font-medium text-[13px] uppercase ${activeTab === tab.id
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
                        {console.log('data[activeTab]', data[activeTab])}
                        {data[activeTab].map((item, index) => (
                            <Accordion key={`accordian-${index}`} heading={item.heading} content={item.content} item={item} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FAQ
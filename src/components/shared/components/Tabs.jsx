// components/Tabs.js
import { getCookieInClient, setCookieInClient } from '@/utils/functions/getCookieInClient';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const Tabs = ({ tabs, isOrderText = false, scrollTo, scrollToTab }) => {
    const t = useTranslations('landingPage.tabs')
    // On refresh the tab will remain selected whch was selected earlier
    const [activeTab, setActiveTab] = useState(() => {
        return Number(getCookieInClient('activeTab')) || 0;
    });

    useEffect(() => {
        setCookieInClient('activeTab', activeTab);
    }, [activeTab]);
    return (
        <div className="w-full">
            {/* Tab Headers */}
            <div className='flex justify-between border-b-2 border-[#D5D5D5] bg-white !sticky top-0 z-[800]'>
                <div className='container'>
                    <div className='flex flex-nowrap justify-between items-center mobile-tabs'>
                        <div className="flex gap2 lg:gap-5 xl:gap-24 md:gap-6 gap-5">
                            {tabs.map((tab, index) => (
                                <button
                                    key={`tab-button-${index}`}
                                    onClick={() => {
                                        setActiveTab(index)
                                        scrollToTab()
                                    }}
                                    className={`leading-[40px] lg:leading-[60px] text-base md:text-lg font-semibold lg:px-4 px-0 py-2 border-b-4 hover:text-textPrimary text-dark ${activeTab === index
                                        ? 'md:border-b-4 border-[#fff] md:border-[#2caea6] text-textPrimary'
                                        : 'border-[#fff]'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                        {isOrderText && <button onClick={scrollTo} className='bg-textPrimary text-lg text-white rounded-md px-3 py-2 hover:bg-[#868686]     lg:ml-0 ml-[15px]'>
                            {t("orderTheTest")}
                        </button>}
                    </div>
                </div>

            </div>

            {/* Tab Content */}
            <div>
                {tabs[activeTab] && tabs[activeTab].content}
            </div>
        </div>
    );
};

export default Tabs;

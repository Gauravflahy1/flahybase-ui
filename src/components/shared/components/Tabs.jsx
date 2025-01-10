// components/Tabs.js
import { useState } from 'react';

const Tabs = ({ tabs, isOrderText = false }) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className="w-full">
            {/* Tab Headers */}
            <div className='flex justify-between'>
                <div className="flex">
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTab(index)}
                            className={`px-4 py-2 font-medium ${activeTab === index
                                ? 'border-b-2 border-blue-500 text-blue-500'
                                : 'text-gray-600 hover:text-blue-500'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                {isOrderText && <button>
                    Order the Test
                </button>}
            </div>

            {/* Tab Content */}
            <div className="p-4">
                {tabs[activeTab] && tabs[activeTab].content}
            </div>
        </div>
    );
};

export default Tabs;

import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import MyData from '../my-data/page';
import UploadReport from '../upload-report/page';
import CaptureShot from '../upload-report/CaptureShot';
import { getCookieInClient, setCookieInClient } from '@/utils/functions/getCookieInClient';

const UserDashboard = () => {
    const [selectedTab, setSelectedTab] = useState(() => {
        return getCookieInClient('selectedTab') || "list";
    });
    const [image, setImage] = useState();

    useEffect(() => {
        setCookieInClient('selectedTab', selectedTab);
    }, [selectedTab]);

    return (

        <div>
            <h1 className="text-xl pb-5 font-semibold">
                Welcome to Dashboard
            </h1>
            <div class="mx-auto pl-4 flex items-center text-[#6C7074] bg-[#F7F9FB] p-2 w-full  max-w-[687px] max-h-[49px] shadow-sm rounded-3xl">
                <Image
                    width={15}
                    height={15}
                    src="/images/search.svg" />
                <input
                    type="text"
                    placeholder="Search"
                    class="bg-transparent w-full px-4 py-2 text-gray-700 outline-none placeholder-gray-500"
                />
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mt-4">
                <div
                    className="p-6  rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]"
                >
                    <div className="bg-teal-100 p-4 rounded-full w-12 h-12 sm:w-20 sm:h-20 xl:w-40 xl:h-40 flex justify-center items-center">
                        <Image
                            layout="fixed"
                            width={88}
                            height={88}
                            src="/report.svg"
                            alt="Report Icon"
                            className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
                        />
                    </div>
                    <h4 className="mt-2 text-lg sm:text-xl xl:text-2xl font-semibold md:leading-7">
                        Download Your Flahyrecovery Report
                    </h4>
                    <div className="bg-teal-100 p-4 rounded-full w-12 h-12 sm:w-20 sm:h-20 xl:w-40 xl:h-40 flex justify-center items-center">
                        <Image
                            layout="fixed"
                            width={88}
                            height={88}
                            src="/report.svg"
                            alt="Report Icon"
                            className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
                        />
                    </div>

                </div>
                <div>
                    <UploadReport />
                </div>
                <div>
                    <CaptureShot setImage={setImage} image={image} />
                </div>
            </div>

            <div className="flex justify-between p-6">
                {/* Heading */}
                <h2 className="text-xl font-semibold mb-4">My Data</h2>
                {/* Select Box */}
                <div className="flex gap-2 max-w-[373px]">
                    <select
                        className="w-full max-w-[171px] p-2 rounded text-gray-700"
                        onChange={(e) => console.log("Selected value:", e.target.value)}
                    >
                        <option value="Option1">Select File Type</option>
                        <option value="Option1">Option 1</option>
                        <option value="Option2">Option 2</option>
                        <option value="Option3">Option 3</option>
                    </select>
                    <div className="flex bg-[#F7F9FB] rounded-lg z-10">
                        <button
                            className={`flex justify-center items-center w-[48px] ${selectedTab === "list"
                                ? "bg-[#2CAEA6]"
                                : ""
                                } rounded-l-lg`}
                            onClick={() => setSelectedTab("list")}
                        >
                            <Image
                                width={20}
                                height={20}
                                src="/images/list-icon.svg"
                            />
                        </button>
                        <button
                            className={`flex justify-center items-center w-[48px] ${selectedTab === "grid"
                                ? "bg-[#2CAEA6]"
                                : ""
                                } rounded-r-lg`}
                            onClick={() => setSelectedTab("grid")}
                        >
                            <Image
                                width={20}
                                height={20}
                                src="/images/grid-icon.svg"
                            />
                        </button>
                    </div>
                </div>
            </div>
            <div>
                {selectedTab === "list" && (
                    <MyData type={selectedTab} />
                )}
                {selectedTab === "grid" && (
                    <MyData type={selectedTab} />
                )}
            </div>
        </div>

    )
}

export default UserDashboard
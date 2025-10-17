import Image from 'next/image'
import React, { useState, useEffect, useCallback } from 'react'
import MyData from '../my-data/page';
import CaptureShot from '../upload-report/CaptureShot';
import { getCookieInClient, setCookieInClient } from '@/utils/functions/getCookieInClient';
import UploadReportDashboard from '../upload-report/UploadReport';
import Modal from '@/ui/modals/Modal';
import UserDownloadReport from './downloadModal';
import { useTranslations } from 'next-intl';
import { fileType } from '@/utils/constants';
import { adminApiRoutes, patientApiRoutes } from '@/api/apiRoutes';
import fetchWrapper from '@/api/fetchWrapper';
import { toast } from 'react-toastify';
import { Button } from 'antd';
import SchedulePickupModal from '@/components/clarity/SchedulePickupModal';
import Link from 'next/link';

const UserDashboard = () => {
    const t = useTranslations();
    const [selectedTab, setSelectedTab] = useState(() => {
        return getCookieInClient('selectedTab') || "list";
    });
    const [image, setImage] = useState();
    const [searchTerm, setSearchTerm] = useState("");
    const [isOpenModal, setisOpenModal] = useState(false);
    const [refreshData, setRefreshData] = useState(false);

    //local states
    const [dataList, setDataList] = useState([]);
    const [filter, setFilter] = useState("");

    const [isOpenScheduleModal, setisOpenScheduleModal] = useState(false);
    const [userData, setUserData] = useState({ first_name: '?' });

    const fetchUserDetails = async () => {
        try {
            const data = await fetchWrapper(adminApiRoutes.userProfile);
            setUserData(data?.user);
        } catch (error) {
            toast.error(error || "An Error occurred!");
        }
    };

    useEffect(() => {
        fetchUserDetails();
    }, []);

    useEffect(() => {
        setCookieInClient('selectedTab', selectedTab);
    }, [selectedTab]);

    useEffect(() => {
        const fetchMyData = async () => {
            try {
                const response = await fetchWrapper(
                    `${patientApiRoutes.getFlahyReports}`
                );
                const { data } = response;

                setDataList(data || []);
            } catch (e) {
                toast.error(e.message || `${t("error.catchError")}`);
            }
        };

        fetchMyData();
    }, [refreshData]);

    const handleModalToggle = () => setisOpenModal((prev) => !prev);

    const handleUploadComplete = () => setRefreshData(prev => !prev);

    return (
        <div>
            <Modal show={isOpenModal}>
                <UserDownloadReport onClose={handleModalToggle} />
            </Modal>
            <div className='flex sm:flex-row flex-col justify-between items-center pb-5 w-full'>
                <div className='md:block hidden'></div>
                <h1 className="text-center lg:text-xl text-base text-[#1B2C3F] font-medium">
                    {t("patientModule.welcome")}
                </h1>
                <div className="flex justify-center items-center">
                    {userData && userData.can_schedule_appointment ? <Button style={{
                        width: "150px",
                        height: "33px",
                        borderRadius: "200px",
                        background: "#D6F5F0",
                        color: "#2CAEA6"
                    }} type="primary" onClick={() => setisOpenScheduleModal(true)}>
                        <Image
                            layout="fixed"
                            width={10}
                            height={10}
                            src="/clock-pickup.svg"
                            alt="Report Icon"
                            className="min-w-[16px] h-[16px] sm:max-w-[16px] sm:max-h-[16px]"
                        />

                        Schedule Pickup
                    </Button> : null}
                    {isOpenScheduleModal ? <SchedulePickupModal fetchUserDetails={fetchUserDetails} onClose={() => setisOpenScheduleModal(false)} /> : null}
                </div>
            </div>

            <div class="mx-auto pl-6 flex items-center text-[#6C7074] bg-[#F7F9FB] p-2 w-full  max-w-[687px] max-h-[49px] shadow-sm rounded-3xl">
                <Image
                    width={16}
                    height={16}
                    alt="search report"
                    src="/images/search.svg" />
                <input
                    type="text"
                    placeholder={t("patientModule.searchPlaceholder")}
                    class="bg-transparent w-full px-4 py-2 text-gray-700 outline-none placeholder-gray-500"
                    value={searchTerm}
                    onChange={(e) => {
                        setFilter("")
                        setSearchTerm(e.target.value)
                    }}
                />
            </div>
            <div className="flex lg:flex-row flex-col items-stretch justify-center gap-5 my-5">

                {dataList.length > 0 && <div
                    className="lg:w-[31%] w-[100%] p-6 rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC] cursor-pointer"
                    onClick={handleModalToggle}
                >
                    <div className='flex items-center md:gap-5 gap-2'>
                        <div className="bg-teal-100 md:p-4 p-2 flex justify-center items-center">
                            <Image
                                layout="fixed"
                                width={20}
                                height={20}
                                src="/report.svg"
                                alt="Report Icon"
                                className="min-w-8 h-8 sm:max-w-[51px] sm:max-h-[51px]"
                            />
                        </div>
                        <h4 className="mt-2 lg:text-lg text-base font-medium md:leading-7">
                            {t("patientModule.downloadReport")}
                        </h4>
                    </div>
                    <div className="flex justify-center items-center">
                        <Image
                            layout="fixed"
                            width={20}
                            height={20}
                            src="/images/download-report-green-icon.svg"
                            alt="Report Icon"
                            className="min-w-8 h-8 sm:max-w-[51px] sm:max-h-[51px]"
                        />
                    </div>
                </div>}

                {dataList.length > 0 && <Link
                    href={`/en/flahy-ai?reportId=${dataList[0].id}`}
                    className="lg:w-[31%] w-[100%] p-6 rounded-lg flex justify-center gap-5 items-center hover:shadow-md bg-[#F9FAFC] cursor-pointer"
                >
                    <div className='flex items-center md:gap-5 gap-2'>
                        <div className=" md:p-4 p-2 flex justify-center items-center">
                            <Image
                                layout="fixed"
                                width={25}
                                height={25}
                                src="/flahy-ai.svg"
                                alt="Report Icon"
                                className="min-w-10 h-10 sm:max-w-[81px] sm:max-h-[81px]"
                            />
                        </div>
                        <h4 className="mt-2 lg:text-lg text-base font-medium md:leading-7">
                            Flahy AI
                        </h4>
                    </div>
                </Link>}

                <div className='lg:w-[31%]  w-[100%] rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]'>
                    <UploadReportDashboard onUploadComplete={handleUploadComplete} />
                </div>
                <div className='lg:w-[31%] w-[100%]  rounded-lg flex justify-between gap-5 items-center hover:shadow-md bg-[#F9FAFC]'>
                    <CaptureShot setImage={setImage} image={image} onUploadComplete={handleUploadComplete} />
                </div>
            </div>
            <div>
                <div className="lg:py-6 lg:px-6 py-8 px-0 lg:pl-40 flex justify-between items-center dashboard-menu-mob">
                    <h2 className="md:text-xl text-base font-semibold">
                        {t("patientModule.userData")}
                    </h2>
                    <div className="flex gap-2 max-w-[373px]">
                        <select
                            value={filter}
                            className="bg-[#F7F9FB] w-full max-w-[171px] py-2 md:px-3 rounded-lg text-gray-700 cursor-pointer"
                            onChange={(e) => {
                                setFilter(e.target.value)
                                setSearchTerm(e.target.value)
                            }}
                        >
                            <option value="">{t("patientModule.selectFileType")}</option>
                            {fileType.map((type) => {
                                return <option key={`filetype-${type}`} value={`.${type}`}>{type}</option>

                            })}
                        </select>
                        <div className="flex bg-[#F7F9FB] rounded-lg z-10">
                            <button
                                className={`flex justify-center items-center lg:p-3 p-2 w-[48px] ${selectedTab === "list"
                                    ? "bg-[#2CAEA6]"
                                    : ""
                                    } rounded-l-lg`}
                                onClick={() => setSelectedTab("list")}
                            >
                                <Image
                                    width={20}
                                    height={20}
                                    src={`/images/${selectedTab === 'grid' ? 'list-icon-black.svg' : 'list-icon.svg'}`}
                                    alt="List view reports"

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
                                    src={`/images/${selectedTab === 'grid' ? 'grid-icon-white.svg' : 'grid-icon.svg'}`}
                                    alt="Grid view reports"
                                />
                            </button>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col justify-center items-center w-full lg:mt-5'>
                    <div className='${selectedTab === "list" ? lg:w-[783px] w-[100%] : lg:max-w-[1003px] w-[100%]'>
                        <MyData type={selectedTab} searchTerm={searchTerm} onUploadComplete={handleUploadComplete} refresh={refreshData} />
                    </div>
                </div>
            </div>
        </div>

    )
}

export default UserDashboard
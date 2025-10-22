import { useState } from "react";
import ReachOutForm from "./ReachOutForm";
import Image from 'next/image'
import PartnerWithUsForm from "./PartnerWithUsForm";
import { useTranslations } from 'next-intl';
import { countryCodeIndia } from "@/utils/constants";

export default function ReachOut() {
    const [activeTab, setActiveTab] = useState("ReachOut");
    const t = useTranslations('landingPage.reachOut');
    const contactNumber = process.env.NEXT_PUBLIC_APP_OFFICE_NUMBER || 6284486429;
    
    return (
        <div className="reachout-section relative">
            <div className="container mx-auto">
                <div className="tabs relative z-40">
                    <div className="grid grid-cols-12 xl:gap-x-[110px] lg:gap-x-[30px]">
                        <div className="lg:col-span-5 col-span-12">
                            <div className="flex gap-3 p-[7px] rounded-[10px] bg-white mb-6 tabs-mobile-width">
                                <button
                                    className={`md:px-4 px-2 py-2  md:text-sm text-[14px] font-medium grow rounded-md ${activeTab === "ReachOut"
                                        ? "bg-teal-600 text-white"
                                        : "bg-[#E9F6F6] text-[#2BADA5]"
                                        }`}
                                    onClick={() => setActiveTab("ReachOut")}
                                >
                                    {t('reachOutButton')}
                                </button>
                                <button
                                    className={`md:px-4 px-2 py-2 md:text-sm text-[14px] font-medium grow rounded-md ${activeTab === "Partner"
                                        ? "bg-teal-600 text-white"
                                        : "bg-[#E9F6F6] text-[#2BADA5]"
                                        }`}
                                    onClick={() => setActiveTab("Partner")}
                                >
                                    {t('partnerButton')}
                                </button>
                            </div>

                            <h1 className="xl:text-[40px] lg:text-30 leading-[43px] text-25 font-medium text-left text-white mb-4">
                                {t('title')}
                            </h1>
                            <p className="text-white text-left lg:text-xl text-[15px] font-light mb-6">
                                {t('contactInfo')}
                                <a href={`tel:${contactNumber}`} className="font-bold"> {countryCodeIndia} {contactNumber}</a>{" "}
                                <span>
                                    {t('knowMore')}
                                </span>
                            </p>
                        </div>
                        <div className="lg:col-span-7 col-span-12">
                            {activeTab === "ReachOut" ? <ReachOutForm /> : <PartnerWithUsForm />}
                        </div>
                    </div>
                </div>
            </div>
            <div className="absolute footer-image-section lg:left-5 left-[-15%] bottom-5">
                <Image
                    width={300}
                    height={300}
                    alt='flayrecovery reach out'
                    src='/images/footer-img-1.svg'
                />
            </div>
            <div className="absolute footer-image-section lg:right-5 right-0 top-8">
                <Image
                    width={150}
                    height={150}
                    alt='flayrecovery reach out'
                    src='/images/footer-img-2.svg'
                />
            </div>
        </div>
    );
}

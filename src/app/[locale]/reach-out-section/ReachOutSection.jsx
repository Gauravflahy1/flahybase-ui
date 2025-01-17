import { useState } from "react";
import ReachOutForm from "./ReachOutForm";
import Image from 'next/image'
import PartnerWithUsForm from "./PartnerWithUsForm";
import { useTranslations } from 'next-intl';

export default function ReachOut() {
    const [activeTab, setActiveTab] = useState("ReachOut");
    const t = useTranslations('landingPage.reachOut');

    return (
        <div className="reachout-section relative">
            <div className="container mx-auto">
                <div className="tabs flex relative z-40">
                    <div className="grid grid-cols-12">
                        <div className="xl:col-span-3 col-span-12">
                            <div className="flex gap-3 p-[7px] rounded-[10px] bg-white mb-6 tabs-mobile-width">
                                <button
                                    className={`md:px-4 px-2 py-2  md:text-sm text-[12px] font-medium grow rounded-md ${activeTab === "ReachOut"
                                        ? "bg-teal-600 text-white"
                                        : "bg-[#E9F6F6] text-[#2BADA5]"
                                        }`}
                                    onClick={() => setActiveTab("ReachOut")}
                                >
                                    {t('reachOutButton')}
                                </button>
                                <button
                                    className={`md:px-4 px-2 py-2 md:text-sm text-[12px] font-medium grow rounded-md ${activeTab === "Partner"
                                        ? "bg-teal-600 text-white"
                                        : "bg-[#E9F6F6] text-[#2BADA5]"
                                        }`}
                                    onClick={() => setActiveTab("Partner")}
                                >
                                    {t('partnerButton')}
                                </button>
                            </div>

                            <h1 className="text-3xl font-medium text-left text-white mb-4">
                                {t('title')}
                            </h1>
                            <p className="text-white text-left text-md font-light mb-6">
                                {t('contactInfo')}
                                <strong>
                                    +91 8288003902{" "}
                                </strong>
                                <span>
                                    {t('knowMore')}
                                </span>
                            </p>
                        </div>
                        <div className="xl-col-span-2"></div>
                        <div className="xl:col-span-7 col-span-12">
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

"use client"
import React, { useEffect, useRef, useState } from 'react'; // <-- Make sure to import useState here
import "../landingPage.css";
import HomeEffect from './HomeEffect';
import { handleLogout } from "@/utils/functions/helperFunctions";
import ProfileMenuLandingPage from "./ProfileMenuLandingPage";
import { useTranslations } from "next-intl";
import ReachOutForm from "./reach-out-section/ReachOutSection";
import Image from 'next/image';
import Link from 'next/link';
import Tabs from '@/components/shared/components/Tabs';
import { footerItems, landingPageTabs } from './landing-page-tab-section/data';
import { publicRoutes } from '@/utils/routes';
import CircularProgressLoader from '@/ui/loaders/CircularProgress';
import Aos from 'aos';

const LandingPage = () => {
    const [isClient, setIsClient] = useState(false)
    
    Aos.init();

    useEffect(() => {
        setIsClient(true)
    }, [])

    const reachOutFormRef = useRef(null);
    const t = useTranslations("landingPage");
    const currentYear = new Date().getFullYear();

    const tabsRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // this function will scroll to reach out form if clicked on order the test button
    const scrollToReachOutForm = () => {
        if (reachOutFormRef.current) {
            reachOutFormRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    const scrollToTab = () => {
        if (tabsRef.current) {
            tabsRef.current.scrollIntoView({ behavior: "smooth" });
        }
    };

    const landingPageTab = landingPageTabs(t)
    const footerItem = footerItems(t)


    if (!isClient) {
        return <div className='w-full h-screen relative flex justify-center items-center'>
            <CircularProgressLoader className='' color='green' />
        </div>
    }

    return (
        <div className="landing-page">
            <header className="header">
                <div className='container flex flex-nowrap justify-between items-center'>
                    <div style={{ display: "flex", alignItems: "center" }} className="logo">
                        <img src="/images/flahybaseIcon.png" width={50} height={42} alt="FlahyRecovery" />
                        <p className='hidden lg:block'><b>FLAHY</b>RECOVERY™</p>
                    </div>
                    <ProfileMenuLandingPage onLogout={handleLogout} />
                </div>
            </header>
            <div className='top-banner'>
                <HomeEffect />
                <div className="content">
                    <img className="circle-bg" src="/bg-circle.png" alt="FlahyRecovery" />
                    <div className="container top-section justify-between !px-0">
                        <div className="text-section">
                            <h1>{t("content.heading")}</h1>
                            <h2>
                                {t.rich("content.precisionWithAI", {
                                    highlight: <span key={'precisionWithAI'} className="highlight">AI</span>,
                                })}
                            </h2>
                            <p>
                                <span>
                                    {t("content.descriptionSpan")}
                                </span>{" "}
                                {t("content.description")}
                            </p>
                            <button onClick={scrollToReachOutForm} className="register-button">{t("content.registerInterest")}</button>
                        </div>

                        <div className="image-section">
                            <div className="product-box">
                                <img src="/productImage.png" alt="FlahyRecovery Product" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='inner-content'>
                <div ref={tabsRef} className='tabs bg-lightGreen'>
                    <Tabs tabs={landingPageTab} isOrderText={true} scrollTo={scrollToReachOutForm} scrollToTab={scrollToTab} />
                </div>
                <div ref={reachOutFormRef}>
                    <ReachOutForm />
                </div>

                <footer className="footer !bg-[#2C3F4D] !py-0">
                    <div className="container flex justify-between items-center">
                        <Link href={publicRoutes.baseRoute} className='xl:block hidden'>
                            <Image
                                width={50}
                                height={42}
                                src='/images/logo-icon.svg'
                                alt="flahyrecovery"
                            />
                        </Link>
                        <div className='footer-links'>
                            <ul className='flex items-center'>
                                {footerItem.map((item) => {
                                    return <li key={`footer-${item.label}`} className='py-7 px-8 border-r border-[#D8D8D8] border-solid'>
                                        <Link href={item.link} className='text-white font-medium'>{item.label}</Link>
                                    </li>
                                })}
                            </ul>
                        </div>
                        <div></div>
                    </div>
                </footer>
                <div className="footer-text">
                    <p className='text-[#425563] lg:text-base text-sm'>
                        {t("footer.copyRight", { year: currentYear })}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
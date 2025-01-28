"use client"
import React, { useEffect, useRef, useState } from 'react'; // <-- Make sure to import useState here

import { handleLogout } from "@/utils/functions/helperFunctions";
import '@/app/landingPage.css'
import { useTranslations } from "next-intl";
import Image from 'next/image';
import Link from 'next/link';
import { publicRoutes } from '@/utils/routes';
import ProfileMenuLandingPage from '../ProfileMenuLandingPage';
import { footerItems } from '../landing-page-tab-section/data';

const TermsLayout = ({ children }) => {
    const [isClient, setIsClient] = useState(false)

    useEffect(() => {
        setIsClient(true)
    }, [])

    const t = useTranslations("landingPage");
    const currentYear = new Date().getFullYear();



    const footerItem = footerItems(t)

    return (
        <div className="landing-page">
            {isClient && <header className="header">
                <div className='container flex flex-nowrap justify-between items-center'>
                    <Link href={publicRoutes.baseRoute}>
                    <div style={{ display: "flex", alignItems: "center" }} className="logo">
                        <img src="/images/logo-icon.svg" width={50} height={42} alt="FlahyRecovery" />
                        <p className='hidden lg:block'><b>FLAHY</b>RECOVERY™</p>
                    </div>
                    </Link>

                    <ProfileMenuLandingPage onLogout={handleLogout} />
                </div>
            </header>}

            <div className='bg-white'>
                <div className='text-left'>
                    {children}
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

export default TermsLayout;
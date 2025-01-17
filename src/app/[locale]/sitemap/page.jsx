"use client";

import { useTranslations } from 'next-intl'
import React from 'react'
import { footerItems } from '../landing-page-tab-section/data';
import Link from 'next/link';
import { publicRoutes } from '@/utils/routes';

const SiteMapPage = () => {

    const footerItems = [
        { label: "Landing Page", link: publicRoutes.baseRoute },
        { label: "Waiver", link: publicRoutes.wavier },
        { label: "Privacy and Policy", link: publicRoutes.privacy },
        { label: "Terms and Conditions", link: publicRoutes.terms },
    ];

    return (
        <div className='bg-white text-black w-screen h-screen p-4'>
            <h1>
                Site Map
            </h1>
            <ul className='flex flex-col'>
                {footerItems.map((item) => {
                    return <li key={`footer-${item.label}`}>
                        <Link href={item.link} className='text-black font-medium'>{item.label}</Link>
                    </li>
                })}
            </ul>

        </div>
    )
}

export default SiteMapPage
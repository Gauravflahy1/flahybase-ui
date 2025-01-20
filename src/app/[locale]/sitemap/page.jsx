"use client";

import React from 'react'
import Link from 'next/link';
import { publicRoutes } from '@/utils/routes';
import { useTranslations } from 'next-intl';
import TermsLayout from '../(terms-condition-privacy-policy)/termsLayout';

const SiteMapPage = () => {
  const t = useTranslations("landingPage.footerLinks")

  const footerItems = [
    { label: "Landing Page", link: publicRoutes.baseRoute, liveLink: "https://flahyrecovery.lusites.xyz/en" },
    { label: "Waiver", link: publicRoutes.wavier, liveLink: "https://flahyrecovery.lusites.xyz/en/waiver" },
    { label: "Privacy and Policy", link: publicRoutes.privacy, liveLink: "https://flahyrecovery.lusites.xyz/enprivacy-policy" },
    { label: "Terms and Conditions", link: publicRoutes.terms, liveLink: "https://flahyrecovery.lusites.xyz/en/terms-condition" },
  ];

  return (
    <TermsLayout>
      <div className="bg-gray-50 w-full min-h-screen">
        <div className="mx-auto p-8 max-w-4xl bg-white shadow-md rounded-lg">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2 pt-4">SiteMap</h1>
          </header>
          <div className="text-base space-y-2">
            <ul className='flex flex-col'>
              {footerItems.map((item) => {
                return <li className='grid lg:grid-cols-3 grid-cols-1 gap-4 mb-3' key={`footer-${item.label}`}>
                  <Link href={item.link} className='text-black font-medium '>{item.label} : </Link>
                  <Link href={item.link} className='font-medium underline text-blue-500'>{item.liveLink}</Link>
                </li>
              })}
            </ul>
          </div>
        </div>
      </div>
    </TermsLayout>
  )
}

export default SiteMapPage
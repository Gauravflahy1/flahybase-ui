"use client";
import React from 'react'
import Link from 'next/link';
import { patientRoutes, publicRoutes } from '@/utils/routes';
import { useTranslations } from 'next-intl';
import TermsLayout from '../(terms-condition-privacy-policy)/termsLayout';
import { appUrl, defaultLocale } from '@/utils/constants';
import { getCookieInClient } from '@/utils/functions/getCookieInClient';

const SiteMapPage = () => {
  const t = useTranslations("landingPage.footerLinks")
  const locale = getCookieInClient('NEXT_LOCALE') || defaultLocale

  const baseUrl = `${appUrl}/${locale}`

  const footerItems = [
    { label: "Landing Page", link: publicRoutes.baseRoute, liveLink: baseUrl },
    { label: "Create Flahy Account", link: patientRoutes.setDetails, liveLink: `${baseUrl}${patientRoutes.setDetails}`},
    { label: "Login", link: patientRoutes.login, liveLink: `${baseUrl}${patientRoutes.login}`},
    { label: "Privacy and Policy", link: publicRoutes.privacy, liveLink: `${baseUrl}${publicRoutes.privacy}` },
    { label: "Terms and Conditions", link: publicRoutes.terms, liveLink: `${baseUrl}${publicRoutes.terms}` },
  ];

  return (
    <TermsLayout>
      <div className="bg-gray-50 w-full sitemap">
        <div className="mx-auto p-8 max-w-4xl bg-white rounded-lg">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2 pt-4">SiteMap</h1>
          </header>
          <div className="text-base space-y-2">
            <ul className='flex flex-col'>
              {footerItems.map((item) => {
                return <li className='md:flex flex-wrap md:flex-nowrap gap-0 lg:gap-4 mb-5 lg:mb-3' key={`footer-${item.label}`}>
                  <div className='text-black font-medium min-w-[220px]'>{item.label} : </div>
                  <Link href={item.link} className='font-medium underline text-blue-500 break-words'>{item.liveLink}</Link>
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
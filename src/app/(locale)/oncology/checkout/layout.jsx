import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { currentYear, publicRoutes } from '@/utils/routes'
import { footerItems } from '../../landing-page-tab-section/data'
import ProfileMenuLandingPage from '../../ProfileMenuLandingPage'

const FlahyRecoveryLayout = ({ children }) => {
  const t = useTranslations('landingPage')
  const footerItem = footerItems(t)

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className='container flex flex-nowrap justify-between items-center'>
          <Link href={publicRoutes.baseRoute} className="logo flex align-items-center gap-2">
            <Image src="/images/logo-icon.svg" width={50} height={42} alt="flahy-logo" />
            <p className='hidden lg:block tracking-widest font-bold text-black'>FLAHY</p>
          </Link>
          <ProfileMenuLandingPage />
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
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
              {footerItem.map((item) => (
                <li
                  key={`footer-${item.label}`}
                  className='py-7 px-8 border-r border-[#D8D8D8] border-solid'
                >
                  <Link href={item.link} className='text-white font-medium'>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div></div>
        </div>
      </footer>

      <div className="footer-text">
        <p className='text-[#425563] lg:text-base text-sm text-center w-full'>
          {t('footer.copyRight', { year: currentYear })}
        </p>
      </div>
    </>
  )
}

export default FlahyRecoveryLayout

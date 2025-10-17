'use client';
import React, { useState } from 'react';
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from '@nextui-org/react';

import { CompanyLogo } from './companyLogo';
import { getCookieInClient } from '@/utils/functions/getCookieInClient';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';

const NavigationBar = () => {
  const pathname = usePathname();
  const locale = getCookieInClient('NEXT_LOCALE') || 'en';
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPrecisionOpen, setIsPrecisionOpen] = useState(false);

  const menuItems = [
    { label: 'Home', route: `/${locale}` },
    {
      label: 'Precision-Care',
      isDropdown: true,
      items: [
        { label: 'Mental Health', route: `/${locale}/flahyclarity` },
        { label: 'Neurology', route: `/${locale}/flahyneuro` },
        { label: 'Oncology', route: `/${locale}/oncology` },
        { label: 'Wellness (Coming Soon)', route: `/${locale}/flahylife` },
      ],
    },
    { label: 'Therapeutics', route: `/${locale}/base` },
    { label: 'Team', route: `/${locale}/about` },
    { label: 'Contact Us', route: `/${locale}/contactus` },
  ];

  return (
    <Navbar
      shouldHideOnScroll
      isMenuOpen={isMenuOpen} 
      onMenuOpenChange={setIsMenuOpen} 
      isBordered
      maxWidth="full"
      className="bg-white font-proxima-nova font-thin"
    >
      {/* Mobile: Menu toggle and brand */}
      <NavbarContent className="sm:hidden" justify="start">
        <Menu size={24} strokeWidth={2} onClick={() => setIsMenuOpen(!isMenuOpen)} />
        <NavbarMenuToggle aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} />
        <NavbarBrand>
          <a href={`/${locale}`} className="flex items-center gap-4 text-black">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest custom-font text-lg uppercase">Flahy</p>
          </a>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop: Brand and menu items */}
      <NavbarContent className="w-full hidden sm:flex gap-10 justify-between" justify="end">
        <NavbarBrand className="gap-4">
          <a href={`/${locale}`} className="flex items-center gap-4 text-black">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest custom-font text-lg uppercase">Flahy</p>
          </a>
        </NavbarBrand>

        {menuItems.map(({ label, route, isDropdown, items }) => (
          <NavbarItem key={label}>
            {!isDropdown ? (
              label === 'Contact Us' ? (
                <a href={route}>
                  <Button
                    className="bg-[#2BAEA6] text-white font-medium text-sm px-4 py-2 rounded-md hover:opacity-90"
                    variant="solid"
                  >
                    {label}
                  </Button>
                </a>
              ) : (
                <a
                  href={route}
                  className={`font-[14px] text-black hover:text-black ${
                    pathname === route
                      ? 'border-[#2BAEA6] border-b pb-1 pt-1'
                      : 'border-white border-b pb-1 pt-1'
                  }`}
                >
                  {label}
                </a>
              )
            ) : (
              <Dropdown isOpen={isPrecisionOpen} onOpenChange={setIsPrecisionOpen} placement="bottom">
                <DropdownTrigger>
                  <Button
                    variant="light"
                    className="text-black font-normal tracking-wide"
                    onPress={(e) => {
                      e.stopPropagation?.();
                      setIsPrecisionOpen((v) => !v);
                    }}
                  >
                    {label}
                  </Button>
                </DropdownTrigger>
                <DropdownMenu
                  style={{
                    background: '#fff',
                    boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
                    border: '1px solid #2caea6',
                  }}
                  aria-label="Precision Care menu"
                >
                  {items.map((sub) => (
                    <DropdownItem key={sub.route}>
                      <a href={sub.route} className="block w-full text-left">
                        {sub.label}
                      </a>
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            )}
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* Mobile Menu (shows when menu toggle is clicked) */}
      <NavbarMenu className="bg-white px-4 py-2 pt-[100px]">
        {menuItems.map(({ label, route, isDropdown, items }, idx) => (
          <NavbarMenuItem key={idx} className='mt-[40px'>
            {!isDropdown ? (
              <a
                href={route}
                className={`text-black hover:text-black block py-2 ${
                  pathname === route ? 'border-black border-b' : 'border-transparent'
                }`}
              >
                {label}
              </a>
            ) : (
              <div className="flex flex-col gap-2 py-2">
                <p className="text-black font-semibold">{label}</p>
                {items.map((sub) => (
                  <a
                    key={sub.route}
                    href={sub.route}
                    className={`ml-2 px-2 py-1 rounded-md transition-colors text-black hover:bg-gray-100 ${
                      pathname === sub.route
                        ? 'border-black border-b pb-1'
                        : 'border-transparent border-b pb-1'
                    }`}
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            )}
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default NavigationBar;

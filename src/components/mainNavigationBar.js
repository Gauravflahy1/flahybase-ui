'use client';
import React, { useState } from 'react';
import "@fontsource/inter/400.css"; 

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
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { CompanyLogo } from './companyLogo';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { patientRoutes, publicRoutes } from '@/utils/routes';
import { deleteCookieInClient } from "@/utils/functions/getCookieInClient";

const NavigationBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPrecisionOpen, setIsPrecisionOpen] = useState(false);

  const menuItems = [
    { label: 'Home', route: publicRoutes.baseRoute },
    {
      label: 'Precision Care',
      isDropdown: true,
      items: [
        { label: 'Wellness', route: publicRoutes.flahylife },
        { label: 'Mental Health', route: publicRoutes.flahyclarity },
        { label: 'Neurology', route: publicRoutes.flahyneuro },
        { label: 'Oncology', route: publicRoutes.oncology },
      ],
    },
    { label: 'Therapeutics', route: publicRoutes.therapeutics },
    { label: 'Sign-Up', route: patientRoutes.setDetails },
    { label: 'Login', route: patientRoutes.login },
    { label: 'Contact Us', route: publicRoutes.contactus },
  ];

  const handleSignupCookie = () => {
    deleteCookieInClient("user");
  };

  return (
    <Navbar
      shouldHideOnScroll
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
      isBordered
      maxWidth="full"
      className="bg-white font-proxima font-thin overflow-hidden"
    >
      {/* Mobile: Menu toggle and brand */}
      <NavbarContent className="sm:hidden overflow-hidden" justify="start">
        <Menu size={24} strokeWidth={2} onClick={() => setIsMenuOpen(!isMenuOpen)} />
        <NavbarMenuToggle aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} />
        <NavbarBrand>
          <Link href={`/`} className="flex items-center gap-4 text-black">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest text-lg uppercase font-inter ">Flahy</p>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop: Brand and menu items */}
      <NavbarContent className="w-full hidden sm:flex gap-10 justify-between" justify="end">
        <NavbarBrand className="gap-4">
          <Link href={`/`} className="flex items-center gap-4 text-black">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest text-lg uppercase font-inter">Flahy</p>
          </Link>
        </NavbarBrand>

        {menuItems.map(({ label, route, isDropdown, items }) => (
          <NavbarItem key={label}>
            {!isDropdown ? (
              label === 'Contact Us' ? (
                <Button
                  as={Link}
                  href={route}
                  className="bg-black text-white font-medium text-sm px-4 py-1 rounded-md hover:opacity-90"
                  variant="solid"
                >
                  {label}
                </Button>
              ) : (
                <Link
                  href={route}
                  onClick={() => {
                    if (label === "Sign-Up") handleSignupCookie();
                  }}
                  className={`font-extralight text-base text-black hover:text-black font-proxima ${
                    pathname === route
                      ? 'border-[#2BAEA6] border-b-2 pb-1 pt-1'
                      : 'border-white border-b-2 pb-1 pt-1'
                  }`}
                >
                  {label}
                </Link>
              )
            ) : (
              <Dropdown isOpen={isPrecisionOpen} onOpenChange={setIsPrecisionOpen} placement="bottom">
                <DropdownTrigger>
                  <Button
                    variant="light"
                    className="font-light text-base text-black hover:text-black font-proxima tracking-wide"
                    onPress={(e) => {
                      e.stopPropagation?.();
                      setIsPrecisionOpen((v) => !v);
                    }}
                  >
                    {label}
                  </Button>
                </DropdownTrigger>

                <DropdownMenu
                  onAction={(key) => router.push(key)}
                  style={{
                    background: '#fff',
                    boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
                    width: '150px',
                    borderRadius: '10px',
                  }}
                >
                  {items.map((sub) => (
                    <DropdownItem key={sub.route} className='rounded'>
                      {sub.label}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            )}
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* MOBILE MENU */}
      <NavbarMenu className="bg-white px-4 py-2 pt-[100px]">
        {menuItems.map(({ label, route, isDropdown, items }, idx) => (
          <NavbarMenuItem key={idx} className="mt-[40px]">
            {!isDropdown ? (
              <Link
                href={route}
                onClick={() => {
                  if (label === "Sign-Up") handleSignupCookie();
                  setIsMenuOpen(false);
                }}
                className={`text-black hover:text-black block py-2 ${
                  pathname === route
                    ? 'border-black border-b'
                    : 'border-transparent'
                }`}
              >
                {label}
              </Link>
            ) : (
              <div className="flex flex-col gap-2 py-2">
                <p className="text-black font-semibold">{label}</p>
                {items.map((sub) => (
                  <Link
                    key={sub.route}
                    href={sub.route}
                    onClick={() => setIsMenuOpen(false)}
                    className={`ml-2 px-2 py-1 rounded-md transition-colors text-black hover:bg-gray-100 ${
                      pathname === sub.route
                        ? 'border-black border-b pb-1'
                        : 'border-transparent border-b pb-1'
                    }`}
                  >
                    {sub.label}
                  </Link>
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

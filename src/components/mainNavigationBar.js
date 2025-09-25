'use client'
import React, { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
} from "@nextui-org/react";
import { CompanyLogo } from "./companyLogo";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { usePathname } from "next/navigation";

const NavigationBar = () => {
  const pathname = usePathname();
  const locale = getCookieInClient("NEXT_LOCALE") || "en"; 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", route: `/${locale}` },
    { label: "Therapeutics", route: `/${locale}/base` },
    { label: "Precision-Care", route: `/${locale}/oncology`, external: true },
    { label: "Team", route: `/${locale}/about` },
    { label: "Contact Us", route: `/${locale}/contactus` },
  ];

  return (
    <Navbar
      shouldHideOnScroll
      onMenuOpenChange={setIsMenuOpen}
      isBordered
      maxWidth="full"
      className="bg-white font-proxima-nova font-thin"
    >
      {/* Mobile Menu */}
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden"
        />
        <NavbarBrand>
          <Link href={`/${locale}`} className="text-black hover:text-black gap-4">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest custom-font text-lg text-black uppercase">
              Flahy
            </p>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop Menu */}
      <NavbarContent className="w-full hidden sm:flex gap-10 justify-between" justify="end">
        <NavbarBrand className="gap-4">
          <Link href={`/${locale}`} className="text-black hover:text-black gap-4">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest custom-font text-lg text-black uppercase">
              Flahy
            </p>
          </Link>
        </NavbarBrand>
        {menuItems.map(({ label, route, external }) => (
          <NavbarItem key={label}>
            <Link
              href={route}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={`text-black hover:text-black ${
                pathname === route
                  ? "border-black border-b-1 pb-1 pt-1"
                  : "border-white border-b-1 pb-1 pt-1"
              }`}
            >
              {label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* Mobile Dropdown */}
      <NavbarMenu>
        {menuItems.map(({ label, route, external }, index) => (
          <NavbarMenuItem key={index}>
            <Link
              href={route}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className={`text-black hover:text-black ${
                pathname === route
                  ? "border-black border-b-1 pb-1 pt-1"
                  : "border-white border-b-1 pb-1 pt-1"
              }`}
            >
              {label}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default NavigationBar;

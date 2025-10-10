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
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button
} from "@nextui-org/react";

import { CompanyLogo } from "./companyLogo";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { usePathname } from "next/navigation";

const NavigationBar = () => {
  const pathname = usePathname();
  const locale = getCookieInClient("NEXT_LOCALE") || "en";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPrecisionOpen, setIsPrecisionOpen] = useState(false);

  const menuItems = [
    { label: "Home", route: `/${locale}` },
    {
      label: "Precision-Care",
      isDropdown: true,
      items: [
        { label: "Mental Health", route: `/${locale}/flahyclarity` },
        { label: "Neurology", route: `/${locale}/flahyneuro` },
        { label: "Oncology", route: `/${locale}/oncology` },
        { label: "Wellness (Coming Soon)", route: `/${locale}/flahyneuro` },
      ],
    },
    { label: "Therapeutics", route: `/${locale}/base` },
    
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
      {/* Mobile */}
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle aria-label={isMenuOpen ? "Close menu" : "Open menu"} />
        <NavbarBrand>
          <a href={`/${locale}`} className="flex items-center gap-4 text-black">
            <CompanyLogo width="40" height="40" />
            <p className="tracking-widest custom-font text-lg uppercase">Flahy</p>
          </a>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop */}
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
              <a
                href={route}
                className={`text-black hover:text-black ${pathname === route ? "border-black border-b pb-1 pt-1" : "border-white border-b pb-1 pt-1"}`}
              >
                {label}
              </a>
            ) : (
              // Controlled dropdown: explicit isOpen + onOpenChange so it reliably opens inside the Navbar.
              <Dropdown isOpen={isPrecisionOpen} onOpenChange={setIsPrecisionOpen} placement="bottom">
                <DropdownTrigger>
                  {/* IMPORTANT: trigger must be a single interactive element (Button here) */}
                  <Button
                    variant="light"
                    className="text-black font-normal tracking-wide"
                    onPress={(e) => {
                      // stop propagation in case Navbar has other click handlers
                      e.stopPropagation?.();
                      setIsPrecisionOpen((v) => !v);
                    }}
                  >
                    {label}
                  </Button>
                </DropdownTrigger>

                <DropdownMenu style={{background: "#fff", boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)", border:"1px solid #2caea6"}} aria-label="Precision Care menu">
                  {items.map((sub) => (
                    <DropdownItem key={sub.route}>
                      {/* use a plain anchor so the click navigates; Next's Link can be used too */}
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

      {/* Mobile menu (simple indented list) */}
      <NavbarMenu>
        {menuItems.map(({ label, route, isDropdown, items }, idx) => (
          <NavbarMenuItem key={idx}>
            {!isDropdown ? (
              <a href={route} className={`text-black hover:text-black ${pathname === route ? "border-black border-b pb-1 pt-1" : "border-white border-b pb-1 pt-1"}`}>{label}</a>
            ) : (
              <NavbarMenuItem style={{
                background: "white",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                padding: 3,
                borderRadius: 10,
              }} className="!bg-white flex flex-col gap-2 p-3 rounded-xl shadow-md z-10">
              <p className="text-black font-semibold">{label}</p>
              {items.map((sub) => (
                <a
                  key={sub.route}
                  href={sub.route}
                  className={`ml-2 px-2 py-1 rounded-md transition-colors text-black hover:bg-gray-100 ${
                    pathname === sub.route
                      ? "border-black border-b pb-1"
                      : "border-transparent border-b pb-1"
                  }`}
                >
                  {sub.label}
                </a>
              ))}
            </NavbarMenuItem>
            
            )}
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
};

export default NavigationBar;

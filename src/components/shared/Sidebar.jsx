"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Sidebar({ menuOptions, className, setClassName }) {
  const pathname = usePathname();
  const currentPath = pathname.slice(0);
  // const [isMobile, setIsMobile] = useState(false);

  // // Handle screen resizing
  // useEffect(() => {
  //   handleResize(); // Set the initial state
  //   window.addEventListener("resize", handleResize);
  //   return () => window.removeEventListener("resize", handleResize);
  // }, []);

  // const handleResize = () => {
  //   setIsMobile(window.innerWidth <= 768); // Change breakpoint as needed
  // };

  // // Update className for mobile
  // useEffect(() => {
  //   if (isMobile) {
  //     setClassName("sidebarClose"); // Default class for mobile
  //   }
  // }, [isMobile, setClassName]);

  const handleClassName = () => {
    setClassName((prev) =>
      prev == "sidebarOpen" ? "sidebarClose" : "sidebarOpen"
    );
  };

  return (
    <aside
      className={`${className} admin-sidebar bg-[#fff] text-black p-6 min-h-screen`}
    >
      <span className="nav-logo-outer"> 
        <Link href="/">
          <Image
            src="/images/flahybase-logo.svg"
            alt="Logo"
            width={215}
            height={31}
            className="logo-full"
          />
          <Image
            src="/images/logo-icon.svg"
            alt="Logo"
            width={41}
            height={36}
            className="logo-icon min-w-[41px]"
          />
        </Link>
      </span>
      <button
        onClick={() => handleClassName()}
        className="sidebar-collapse-btn"
      >
        <Image
          src="/images/collapse-arrow.svg"
          alt="Logo"
          width={21}
          height={21}
        />
      </button>
      <nav>
        {menuOptions.map((item, index) => (
          <Link
            key={item.title + index}
            href={item.path}
            className={` menuItem flex items-center p-2 mb-4 rounded transition-colors duration-200 
              ${
                currentPath === item.path
                  ? "bg-white text-gray-800"
                  : "hover:bg-[#D8E8D4] hover:text-primary"
              }
              ${
                currentPath.includes(item.path) &&
                "bg-[#D8E8D4] hover:text-primary active-tab"
              }
              
              `}
          >
            <Image
              src={item.imagePath}
              alt="Menu Icon"
              width={40}
              height={40}
            />
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

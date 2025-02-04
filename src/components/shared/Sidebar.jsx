"use client";
import { useDeviceType } from "@/hooks/useDeviceType";
import { publicRoutes } from "@/utils/routes";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Sidebar({ menuOptions, className, setClassName }) {
  const pathname = usePathname();
  const currentPath = pathname.slice(0);
  const [isSmallDevice] = useDeviceType();

  // Update className for mobile device
  useEffect(() => {
    if (isSmallDevice) {
      setClassName("sidebarClose"); // Default class for mobile
    }
  }, [isSmallDevice, setClassName]);

  const handleClassName = () => {
    setClassName((prev) =>
      prev == "sidebarOpen" ? "sidebarClose" : "sidebarOpen"
    );
  };

  return (
    <aside
      className={`${className} admin-sidebar bg-[#fff] text-black p-6 min-h-screen`}
    >
      <div className="nav-logo-outer">
        <Link href={publicRoutes.baseRoute}>
          <div className="text-1xl flex items-center gap-2 logo-full">
            <Image
              src="/images/flahybaseIcon.svg"
              alt="Logo"
              width={50}
              height={31}
              className="logo-full"
            />
            <p ><b>FLAHY</b>RECOVERY™</p>
          </div>
          <Image
            src="/images/logo-icon.svg"
            alt="Logo"
            width={50}
            height={40}
            className="logo-icon min-w-[50px]"
          />
        </Link>
      </div>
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
            className={`menuItem flex items-center p-2 mb-4 rounded transition-colors duration-200 
              ${currentPath === item.path
                ? "bg-white text-gray-800"
                : "hover:bg-[#D8E8D4] hover:text-primary"
              }
              ${currentPath.includes(item.path) &&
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

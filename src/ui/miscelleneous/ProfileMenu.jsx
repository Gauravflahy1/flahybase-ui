import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";

export default function ProfileMenu({ onLogout, onAccountSettings }) {
  const loggedInUser = getCookieInClient("auth_token");
  const t = useTranslations("Header");
  const menuRef = useRef(null);
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = () => {
    router.push(`${patientRoutes.login}`);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={toggleMenu}
        className="rounded-full bg-white focus:outline-none h-[52px] w-[92px] border border-[#D8E8D4] p-[6px]"
      >
        <div className="flex bg-white justify-between items-center rounded-xl w-full">
          <Image
            src={"/profileIcon.png"}
            alt="profile"
            width={34}
            height={34}
            className="w-9 h-9"
          />
          <Image
            src={"/setting.svg"}
            alt="settings"
            width={22}
            height={22}
            className="w-[22px] h-[22px] rounded-lg overflow-hidden object-cover"
          />
        </div>
      </button>

      {isOpen && (
        <div className="popover-custom absolute px-3 right-0 mt-2 w-[253px] bg-white rounded-md shadow-lg border border-gray">
          <div className="flex items-center gap-3 pt-3">
            <span className="text-base font-bold min-w-10 w-10 h-10 rounded-full flex justify-center items-center bg-[#75BAD8] text-white leading-7">
              W
            </span>
            <div className="flex flex-col">
              <span className="text-textLight text-sm font-semibold pb-0 leading-tight">
                Good Morning,
              </span>
              <span className="text-textLight text-sm font-light leading-tight">
                West Fresno
              </span>
            </div>
          </div>
          <ul className="py-2">
            {loggedInUser && (
              <li className="border-b border-gray">
                <button
                  onClick={onAccountSettings}
                  className="flex items-center py-3 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left"
                >
                  <Image
                    src="/accountSettings.svg"
                    alt="Account Settings Icon"
                    width={15}
                    height={15}
                    className="mr-2"
                  />
                  {t("accountSettings")}
                </button>
              </li>
            )}
            <li>
              <button
                onClick={loggedInUser ? onLogout : handleLogin}
                className="flex items-center py-2 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left"
              >
                <Image
                  src="/logout.svg"
                  alt="Logout Icon"
                  width={15}
                  height={15}
                  className="mr-2"
                />

                {loggedInUser ? t("logout") : "login"}
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

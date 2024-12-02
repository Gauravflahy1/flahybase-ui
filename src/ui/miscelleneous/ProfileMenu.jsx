import { adminApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";

export default function ProfileMenu({ onLogout, onAccountSettings }) {
  const loggedInUser = getCookieInClient("auth_token");
  const t = useTranslations("Header");
  const menuRef = useRef(null);
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState({});

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };
  useEffect(() => {
    fetchUserDetails()
  }, [])

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = () => router.push(`${patientRoutes.login}`);
  const fetchUserDetails = async () => {
    try {
      const data = await fetchWrapper(adminApiRoutes.userProfile);
      if (data.errors) {
        toast.error(data.errors[0]?.message);
        return;
      }
      setUserData(data?.user);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    }
  };

  const firstLetter = userData?.name && userData?.name[0];
  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={toggleMenu}
        className="rounded-full bg-white focus:outline-none h-[52px] w-[92px] border border-[#D8E8D4] p-[6px]"
      >
        <div className="flex bg-white justify-between items-center rounded-xl w-full">
          {userData?.name ?
            <div className="flex justify-center items-center bg-black text-white w-9 h-9 rounded-full">
              {firstLetter}
            </div> :
            <Image
              src={"/profileIcon.png"}
              alt="profile"
              width={34}
              height={34}
              className="w-9 h-9"
            />}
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
          <ul className="py-2">
            {loggedInUser && (
              <li className="border-b border-gray">
                <button
                  onClick={() => {
                    setIsOpen(false)
                    onAccountSettings()
                  }}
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

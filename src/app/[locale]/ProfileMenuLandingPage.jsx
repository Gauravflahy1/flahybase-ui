import Modal from "@/ui/modals/Modal";
import { getFirstLetter } from "@/utils/constants";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import RestrictionForm from "./AccessRestricted";

export default function ProfileMenuLandingPage({ onLogout }) {
  const loggedInUser = getCookieInClient("auth_token");
  const user = JSON.parse(getCookieInClient("user") || null);
  const t = useTranslations("Header");
  const menuRef = useRef(null);
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isRestrictedOpen, setIsRestrictedOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleCreateAccount = () => {
    setIsRestrictedOpen(true)
    // router.push(patientRoutes.setDetails) TODO
  }

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogin = () => router.push(`${patientRoutes.login}`);

  return (
    <div>
      <div className="relative" ref={menuRef}>
        {loggedInUser ? (
          <button
            aria-label="Open profile menu"
            onClick={toggleMenu}
            className="rounded-full bg-white focus:outline-none h-[52px] w-[92px] border border-[#D8E8D4] p-[6px]"
          >
            <div className="flex bg-white justify-between items-center rounded-xl w-full">
              <div className="flex items-center gap-3 ">
                <span className="text-base font-bold min-w-10 w-10 h-10 rounded-full flex justify-center items-center bg-[#75BAD8] text-white leading-7">
                  {getFirstLetter(user?.name)}
                </span>
              </div>
              <Image
                src={"/setting.svg"}
                alt="settings"
                width={22}
                height={22}
                className="w-[22px] h-[22px] rounded-lg overflow-hidden object-cover"
              />
            </div>
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              className={`bg-[#2CAEA6] text-white font-semibold p-2 rounded-md hover:bg-darkGreen hover:text-white w-full`}
              onClick={handleCreateAccount}
            >
              {t("createAccount")}
            </button>
            <button
              className={`bg-white text-primary font-semibold p-2 rounded-md hover:bg-darkGreen hover:text-white w-full sm:w-[160px] border-2 border-primary hover:border-darkGreen `}
              onClick={handleLogin}
            >
              {t("login")}
            </button>

          </div>
        )}

        {isOpen && (
          <div className="popover-custom absolute px-3 right-0 mt-2 w-[253px] bg-white rounded-md shadow-lg border border-gray">
            <ul className="py-2">
              <li>
                <button
                  onClick={() => router.push(`${patientRoutes.dashboard}`)}
                  className="flex items-center py-2 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left"
                >
                  <Image
                    src="/images/dashboardIcon-grey.svg"
                    alt="Logout Icon"
                    width={15}
                    height={15}
                    className="mr-2"
                  />
                  {t("dashboard")}
                </button>
              </li>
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
      <Modal show={isRestrictedOpen}>
        <RestrictionForm onClose={() => setIsRestrictedOpen(false)} />
      </Modal>
    </div>
  );
}

'use client';
import Modal from "@/ui/modals/Modal";
import { getFirstLetter } from "@/utils/constants";
import { getCookieInClient, setCookieInClient } from "@/utils/functions/getCookieInClient";
import { patientRoutes, publicRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import RestrictionForm from "./AccessRestricted";
// import LanguageSelector from "@/components/shared/components/LanguageSelect";
import fetchWrapper from "@/api/fetchWrapper";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { handleLogout } from "@/utils/functions/helperFunctions";

export default function ProfileMenuLandingPage({ onLogout }) {
  const [loading, setLoading] = useState(false);
  const loggedInUser = getCookieInClient("auth_token");
  const user = JSON.parse(getCookieInClient("user") || null);
  const t = useTranslations("Header");
  const menuRef = useRef(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const restrictedUser = searchParams.get("restricted");

  const [modalState, setModalState] = useState({
    menuOpen: false,
    languageOpen: false,
    restrictedOpen: false,
  });

  const toggleMenu = () =>
    setModalState((prev) => ({ ...prev, menuOpen: !prev.menuOpen }));

  const checkLocationSupport = () => {
    if (loading) {
      return
    }
    setLoading(true);

    fetch("https://ipinfo.io/json").then((response) => {
      if (response.ok) {
        response.json().then((data) => {
          const checkLocationUrl = `/get-location/${data.ip}`;
          fetchWrapper(checkLocationUrl)
            .then((response) => {
              if (response.status == 404) {
                setModalState((prev) => ({ ...prev, restrictedOpen: true }));
                setLoading(false)
                return
              }
              handleCreateAccount();
            })
            .catch(() => {
              setModalState((prev) => ({ ...prev, restrictedOpen: true }));
            })
        });
      }
    }).catch(() => {
      setModalState((prev) => ({ ...prev, restrictedOpen: true }));
      handleCreateAccount();
    }).finally(() => {
      setLoading(false)
    })
  };

  const handleCreateAccount = () => {
    setCookieInClient("is_new_user", true);
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie =
      "login_user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    router.push(patientRoutes.setDetails);
  };

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setModalState((prev) => ({ ...prev, menuOpen: false }));
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, []);

  useEffect(() => {
    if (modalState.languageOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    // Cleanup to ensure class is removed when the component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [modalState.languageOpen]);

  const handleLogin = () => {
    document.cookie = "is_new_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    router.push(patientRoutes.login);
  }

  return (
    <div>
      <div
        className='relative'
        ref={menuRef}>
        {loggedInUser ? (
          <div className='flex gap-4'>
            <button
              aria-label='Open profile menu'
              onClick={toggleMenu}
              className='rounded-full bg-white focus:outline-none h-[52px] w-[92px] border border-[#D8E8D4] p-[6px]'>
              <div className='flex bg-white justify-between items-center rounded-xl w-full'>
                <div className='flex items-center gap-3 '>
                  <span className='text-base font-bold min-w-10 w-10 h-10 rounded-full flex justify-center items-center bg-[#75BAD8] text-white leading-7'>
                    {getFirstLetter(user?.name)}
                  </span>
                </div>
                <Image
                  src={"/setting.svg"}
                  alt='settings'
                  width={22}
                  height={22}
                  className='min-w-[22px]'
                />
              </div>
            </button>
          </div>
        ) : (
          <div className='flex gap-2 sm:gap-4'>
            <button
              className={`bg-[#2CAEA6] text-white font-semibold p-2 rounded-md hover:bg-[#868686] hover:text-white whitespace-nowrap w-full ${loading ? "cursor-not-allowed" : ""}`}
              onClick={checkLocationSupport}>
              <span className="hidden md:inline">{loading ? <CircularProgressLoader color="white" /> : `${t("createFlahyAccount")}`}</span>
              <span className="md:hidden">{loading ? <CircularProgressLoader color="white" /> : `${t("createAccount")}`}</span>
            </button>
            <button
              className={`bg-white text-[#2CAEA6] font-semibold p-2 rounded-md hover:bg-[#2CAEA6] hover:text-white w-full sm:w-[160px] border-2 border-[#2CAEA6] hover:border-[#2CAEA6] `}
              onClick={handleLogin}>
              <span>{t("login")}</span>
            </button>
          </div>

        )}

        {modalState.menuOpen && (
          <div className='popover-custom absolute px-3 right-0 mt-2 w-[253px] bg-white rounded-md shadow-lg border border-gray'>
            <ul className='py-2'>
              <li>
                <button
                  onClick={() => router.push(`${patientRoutes.dashboard}`)}
                  className='flex items-center py-2 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left'>
                  <Image
                    src='/images/dashboardIcon-grey.svg'
                    alt='Logout Icon'
                    width={15}
                    height={15}
                    className='mr-2'
                  />
                  {t("dashboard")}
                </button>
              </li>
              <li>
                <button
                  onClick={loggedInUser ? onLogout ? onLogout : handleLogout : handleLogin}
                  className='flex items-center py-2 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left'>
                  <Image
                    src='/logout.svg'
                    alt='Logout Icon'
                    width={15}
                    height={15}
                    className='mr-2'
                  />
                  {loggedInUser ? t("logout") : "login"}
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
      <Modal show={modalState.restrictedOpen || restrictedUser}>
        <RestrictionForm onClose={() => {
          setModalState((prev) => ({ ...prev, restrictedOpen: false }))
          router.push(publicRoutes.baseRoute)
        }} />
      </Modal>
    </div>
  );
}
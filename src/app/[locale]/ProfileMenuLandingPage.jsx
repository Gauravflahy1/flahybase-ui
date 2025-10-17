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
import fetchWrapper from "@/api/fetchWrapper";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import dynamic from "next/dynamic";

// Dynamically import KnowYourAncestry component
const KnowYourAncestry = dynamic(() => import("@/components/life/KnowYourAncestry"), { ssr: false });

export default function ProfileMenuLandingPage({ site = "flahylife", onLogout }) {
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState(null); // <-- state for dynamic component
  const loggedInUser = getCookieInClient("auth_token");
  const user = JSON.parse(getCookieInClient("user") || null);
  const t = useTranslations("Header");
  const menuRef = useRef(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const restrictedUser = searchParams.get("restricted");

  const [modalState, setModalState] = useState({
    restrictedOpen: false,
  });

  const checkLocationSupport = () => {
    if (loading) return;
    setLoading(true);

    fetch("https://ipinfo.io/json")
      .then((response) => {
        if (response.ok) {
          response.json().then((data) => {
            const checkLocationUrl = `/get-location/${data.ip}`;
            fetchWrapper(checkLocationUrl)
              .then((response) => {
                if (response.status == 404) {
                  setModalState({ restrictedOpen: true });
                  setLoading(false);
                  return;
                }
                handleCreateAccount();
              })
              .catch(() => {
                setModalState({ restrictedOpen: true });
              });
          });
        }
      })
      .catch(() => {
        setModalState({ restrictedOpen: true });
        handleCreateAccount();
      })
      .finally(() => {
        setLoading(false);
      });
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
      setMenuOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = () => {
    document.cookie =
      "is_new_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    router.push(patientRoutes.login);
  };

  // Menu items per site
  const menuConfig = {
    flahylife: [
      { label: "Susceptibility Detection", path: "/susceptibility-detection" },
      { label: "Your Personal AI", path: "/personal-ai" },
      { label: "Know Your Ancestry", id: "know-your-ancestry" }, // <-- use component
      { label: "Drug Passport", path: "/drug-passport" },
      { label: "Drug Passport Benefits", path: "/drug-passport-benefits" },
      { label: "Drugs Covered", path: "/drugs-covered" },
      { label: "The FlahyLife Report", path: "/flahylife-report" },
      { label: "The FlahyLife Test Process", path: "/flahylife-test-process" },
      { label: "FAQ’s", path: "/faq" },
      { label: "Home", path: "/" },
    ],
    flahyclarity: [
      { label: "Conditions We Test For", path: "/" },
      { label: "How this Test will Help You", path: "/" },
      { label: "The Flahy Clarity Report", path: "/clarity-request" },
      { label: "Your Personal AI", path: "/personal-ai" },
      { label: "Test Process", path: "/clarity-test-process" },
      { label: "Broad Categories of Drugs", path: "/" },
      { label: "Benefits of FlahyClarity", path: "/" },
      { label: "Request Appointment", path: "/" },
      { label: "FAQ’s", path: "/clarity-faq" },
      { label: "Home", path: "/" },
    ],
    flahyneuro: [
      { label: "Neuro Assessment", path: "/neuro-assessment" },
      { label: "Cognitive Insights", path: "/cognitive-insights" },
      { label: "Brain Health Report", path: "/brain-health-report" },
      { label: "FAQ’s", path: "/neuro-faq" },
      { label: "Home", path: "/" },
    ],
  };

  const mobileMenuItems = menuConfig[site] || menuConfig.flahylife;

  return (
    <div>
      {/* MOBILE HEADER */}
      <div className="flex md:hidden justify-end items-center px-4 py-3 bg-white shadow-sm">
        <button onClick={() => setMenuOpen(true)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="#2CAEA6"
            className="w-7 h-7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 5.75h16.5M3.75 12h16.5m-16.5 6.25h16.5"
            />
          </svg>
        </button>
      </div>

      {/* MOBILE FULLSCREEN MENU */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col p-6 overflow-auto">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Image
                src="/flahybaseLogo.png"
                alt="Flahy Logo"
                width={32}
                height={32}
              />
              <span className="font-bold text-lg text-[#2CAEA6]">{site}</span>
            </div>
            <button onClick={() => setMenuOpen(false)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="#2CAEA6"
                className="w-7 h-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col gap-4 text-lg font-medium text-gray-700 mb-6">
            {mobileMenuItems.map((item, index) => (
              <button
                key={index}
                className="text-left hover:text-[#2CAEA6]"
                onClick={() => {
                  if (item.component) {
                    setActiveComponent(() => item.component); // show component instead of navigating
                  } else if (item.path) {
                    router.push(item.path);
                  }
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-300 my-4"></div>

          {/* Create Account / Login Buttons */}
          <div className="flex gap-4 mb-4">
            <button
              className="bg-[#2CAEA6] text-white font-semibold p-2 rounded-md w-1/2 flex justify-center"
              onClick={() => {
                checkLocationSupport();
                setMenuOpen(false);
              }}
            >
              {loading ? <CircularProgressLoader color="white" /> : "Create Account"}
            </button>
            <button
              className="bg-white text-[#2CAEA6] font-semibold p-2 rounded-md border-2 border-[#2CAEA6] w-1/2 flex justify-center"
              onClick={() => {
                handleLogin();
                setMenuOpen(false);
              }}
            >
              Login
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP / TABLET MENU */}
      <div className="hidden md:block relative" ref={menuRef}>
        {loggedInUser ? (
          <div className="flex gap-4">
            <button
              aria-label="Open profile menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="rounded-full bg-white focus:outline-none h-[52px] w-[92px] border border-[#D8E8D4] p-[6px]"
            >
              <div className="flex bg-white justify-between items-center rounded-xl w-full">
                <div className="flex items-center gap-3">
                  <span className="text-base font-bold min-w-10 w-10 h-10 rounded-full flex justify-center items-center bg-[#75BAD8] text-white leading-7">
                    {getFirstLetter(user?.name)}
                  </span>
                </div>
                <Image
                  src={"/setting.svg"}
                  alt="settings"
                  width={22}
                  height={22}
                  className="min-w-[22px]"
                />
              </div>
            </button>
          </div>
        ) : (
          <div className="flex gap-2 sm:gap-4">
            <button
              className={`bg-[#2CAEA6] text-white font-semibold p-2 rounded-md hover:bg-[#868686] w-full ${loading ? "cursor-not-allowed" : ""}`}
              onClick={checkLocationSupport}
            >
              {loading ? <CircularProgressLoader color="white" /> : "Create Account"}
            </button>
            <button
              className="bg-white text-[#2CAEA6] font-semibold p-2 rounded-md hover:bg-[#2CAEA6] hover:text-white border-2 border-[#2CAEA6]"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>
        )}
      </div>

      {/* Restriction Modal */}
      <Modal show={modalState.restrictedOpen || restrictedUser}>
        <RestrictionForm
          onClose={() => {
            setModalState({ restrictedOpen: false });
            router.push(publicRoutes.baseRoute);
          }}
        />
      </Modal>

      {/* Render dynamic component on mobile */}
      <div className="md:hidden mt-6">
        {activeComponent && <activeComponent />}
      </div>
    </div>
  );
}

'use client';
import Modal from "@/ui/modals/Modal";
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

// Menu items per site
const menuConfig = {
  flahylife: [
    { label: "Susceptibility Detection", anchor: "susceptibility" },
    { label: "Your Personal AI", anchor: "personal-ai" },
    { label: "Know Your Ancestry", anchor: "know-your-ancestry" },
    { label: "Drug Passport", anchor: "drug-passport" },
    { label: "Drug Passport Benefits", anchor: "pharmacogenetic" },
    { label: "Drugs Covered", anchor: "drug-categories" },
    { label: "The FlahyLife Report", anchor: "flahylife-report" },
    { label: "The FlahyLife Test Process", anchor: "flahylife-test-process" },
    { label: "FAQ's", anchor: "faq" },
    { label: "Home", path: "/" },
  ],
  flahyclarity: [
    { label: "Conditions We Test For", anchor: "conditions-we-test" },
    { label: "How this Test will Help You", anchor: "how-this-test-helps" },
    { label: "The Flahy Clarity Report", anchor: "clarity-report" },
    { label: "Your Personal AI", anchor: "personal-ai" },
    { label: "Test Process", anchor: "test-process-mobile" },
    { label: "Broad Categories of Drugs", anchor: "broad-categories" },
    { label: "Benefits of FlahyClarity", anchor: "benefits" },
    { label: "Request Appointment", anchor: "request-appointment" },
    { label: "FAQ's", anchor: "faq" },
    { label: "Home", path: "/" },
  ],
  flahyneuro: [
    
    { label: "AccelerateRecovery", anchor: "accelerateRecovery" },
    { label: "The Flahy Neuro Report", anchor: "neuro-report" },
    { label: "Your Personal AI", anchor: "personal-ai" },
    { label: "Test Process", anchor: "test-process-mobile" },
    { label: "Broad Categories of Drugs", anchor: "broad-categories" },
    { label: "Benefits of FlahyNeuro", anchor: "benefits" },
    { label: "Request Appointment", anchor: "request-appointment" },
    { label: "FAQ's", anchor: "faq" },
    { label: "Home", path: "/" },
  ],
};

export default function ProfileMenuLandingPage({ site = "flahylife" }) {
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const restrictedUser = searchParams.get("restricted");
  const [modalState, setModalState] = useState({ restrictedOpen: false });
  const mobileMenuItems = menuConfig[site] || menuConfig.flahylife;

  const checkLocationSupport = () => {
    if (loading) return;
    setLoading(true);

    fetch("https://ipinfo.io/json")
      .then((response) => response.ok && response.json())
      .then((data) => {
        const checkLocationUrl = `/get-location/${data.ip}`;
        return fetchWrapper(checkLocationUrl);
      })
      .then((response) => {
        if (response?.status === 404) setModalState({ restrictedOpen: true });
        else handleCreateAccount();
      })
      .catch(() => setModalState({ restrictedOpen: true }))
      .finally(() => setLoading(false));
  };

  const handleCreateAccount = () => {
    setCookieInClient("is_new_user", true);
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie = "login_user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    router.push(patientRoutes.setDetails);
  };

  const handleLogin = () => {
    document.cookie = "is_new_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    router.push(patientRoutes.login);
  };

  const handleAnchorNavigation = (anchor) => {
    if (!anchor) return;
    const targetElement = document.getElementById(anchor);
    if (targetElement) {
      const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - 80, behavior: 'smooth' });
      window.history.pushState(null, null, `#${anchor}`);
    }
  };

  useEffect(() => {
    const hash = window?.location?.hash?.replace('#', '');
    if (hash) handleAnchorNavigation(hash);
  }, [mobileMenuItems]);

  return (
    <div>
      {/* MOBILE HEADER */}
      <div className="flex md:hidden justify-end items-center px-4 py-3 bg-white shadow-sm">
        <button onClick={() => setMenuOpen(true)}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="#2CAEA6" className="w-7 h-7">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.75h16.5M3.75 12h16.5m-16.5 6.25h16.5" />
          </svg>
        </button>
      </div>

      {/* MOBILE FULLSCREEN MENU */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col p-6 overflow-auto">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Image src="/flahybaseLogo.png" alt="Flahy Logo" width={32} height={32} />
              <span className="font-bold text-lg text-[#2CAEA6]">{site}</span>
            </div>
            <button onClick={() => setMenuOpen(false)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="#2CAEA6" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="flex flex-col gap-4 text-lg font-medium text-gray-700 mb-6">
            {mobileMenuItems.map((item, index) => (
              <button
                key={index}
                className="text-left hover:text-[#2CAEA6]"
                onClick={() => {
                  if (item.anchor) {
                    setMenuOpen(false); // close menu immediately
                    setTimeout(() => handleAnchorNavigation(item.anchor), 300); // slight delay to allow menu to close
                  }
                  else if (item.path) {
                    router.push(item.path);
                    setMenuOpen(false);
                  }
                }}
              >
                {item.label}
              </button>
            ))}

          </div>

          <div className="border-t border-gray-300 my-4"></div>

          {/* Mobile Create Account / Login */}
          <div className="flex gap-4 mb-4">
            <button
              className="bg-[#2CAEA6] text-white font-semibold p-2 rounded-md w-1/2 flex justify-center"
              onClick={() => { checkLocationSupport(); setMenuOpen(false); }}
            >
              {loading ? <CircularProgressLoader color="white" /> : "Create Account"}
            </button>
            <button
              className="bg-white text-[#2CAEA6] font-semibold p-2 rounded-md border-2 border-[#2CAEA6] w-1/2 flex justify-center"
              onClick={() => { handleLogin(); setMenuOpen(false); }}
            >
              Login
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP - Only Create Account and Login buttons */}
      <div className="hidden md:flex justify-end gap-4">
        <button
          className="bg-[#2CAEA6] text-white font-semibold p-2 rounded-md hover:bg-[#75BAD8]"
          onClick={checkLocationSupport}
        >
          {loading ? <CircularProgressLoader color="white" /> : "Create Account"}
        </button>
        <button
          className="bg-white text-[#2CAEA6] font-semibold p-2 rounded-md border-2 border-[#2CAEA6] hover:bg-[#2CAEA6] hover:text-white"
          onClick={handleLogin}
        >
          Login
        </button>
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

      {/* Mobile dynamic component rendering */}
      <div className="md:hidden mt-6">
        {activeComponent && React.createElement(activeComponent)}
      </div>
    </div>
  );
}

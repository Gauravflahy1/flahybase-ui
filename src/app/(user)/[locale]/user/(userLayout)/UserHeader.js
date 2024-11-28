"use client";
import Modal from "@/ui/modals/Modal";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ProfileMenu from "@/ui/miscelleneous/ProfileMenu";
import { useTranslations } from "next-intl";
import UploadTestReportForm from "@/components/admin/UploadReportForm";
import AddFlahyRecoveryOrder from "@/components/organization/FlahyRecoveryOrderForm";
import LanguageSwitcher from "@/components/shared/LanguageSwitch";

const userTypeObj = {
  admin: "admin",
  organization: "lab",
  user: "user",
};

export default function UserHeader() {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [showFlahyRecoveryModal, setShowFlahyRecoveryModal] = useState(false);
  const [userType, setUserType] = useState();
  const t = useTranslations("Header");
  const router = useRouter();

  const getUserType = () => {
    const userTypeCookie = getCookieInClient("user_type");
    const decodedEncrypteduserType = decodeURIComponent(userTypeCookie);
    return decodedEncrypteduserType && applicationEnvironment === "production"
      ? decryptData(decodedEncrypteduserType)
      : userTypeCookie || null;
  };

  useEffect(() => {
    const type = getUserType();
    setUserType(type);
  }, []);

  const handleModalToggle = () => {
    if (userType === userTypeObj.admin) {
      setShowUploadReportModal((prev) => !prev);
    } else if (userType === "organization") {
      setShowFlahyRecoveryModal((prev) => !prev);
    }
  };

  const handleLogout = async () => {
    sessionStorage.clear();
    document.cookie =
      "user_type=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie =
      "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie = "user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    document.cookie =
      "login_user_id=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    window.location.reload();
  };

  const handleAccountSettings = () =>
    router.push("/" + userType + "/account-settings");

  return (
    <>
      <header className="flex justify-between items-center bg-white px-5 py-3">
        <div
          onClick={() => {
            router.push("/");
          }}
        >
          <Image
            src="/images/flahybase-logo.svg"
            alt="FashyBase"
            title="FashyBase"
            width={215}
            height={30}
            className="w-[115px] sm:w-[215px] hidden sm:block"
          />
          <Image
            src="/images/logo-icon.svg"
            alt="FashyBase"
            title="FashyBase"
            width={45}
            height={45}
            className="w-[45px] sm:hidden"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
          <LanguageSwitcher />
          {/* <span className="bg-[#D8E8D4] h-9 w-9 rounded-md flex items-center justify-center cursor-pointer">
            <Image src={"/bellIcon.svg"} alt="bell" width={17} height={21} />
          </span> */}
          <ProfileMenu
            onLogout={handleLogout}
            onAccountSettings={handleAccountSettings}
          />
        </div>
      </header>
    </>
  );
}

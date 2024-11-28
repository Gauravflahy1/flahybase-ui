"use client";
import Modal from "@/ui/modals/Modal";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useEffect, useState } from "react";
import UploadTestReportForm from "../admin/UploadReportForm";
import { useRouter } from "next/navigation";
import AddFlahyRecoveryOrder from "../organization/FlahyRecoveryOrderForm";
import Image from "next/image";
import ProfileMenu from "@/ui/miscelleneous/ProfileMenu";
import LanguageSwitcher from "./LanguageSwitch";
import { useTranslations } from "next-intl";
import Notification from "./Notification";
import fetchWrapper from "@/api/fetchWrapper";
import { adminApiRoutes } from "@/api/apiRoutes";

const userTypeObj = {
  admin: "admin",
  organization: "lab",
  user: "user",
};

export default function Header() {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [showFlahyRecoveryModal, setShowFlahyRecoveryModal] = useState(false);
  const [notificationData, setNotificationData] = useState([]);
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

  const getNotification = async () =>{
    const response = await fetchWrapper(adminApiRoutes.getNotification)
    setNotificationData(response?.data?.data ?? [])
  }

  useEffect(()=>{
    getNotification()
  },[])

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

<<<<<<< HEAD
  const handleAccountSettings = () => router.push(`/${userType}/account-settings`);
=======
  const handleAccountSettings = () =>
    router.push(`/${userType}/account-settings`);
>>>>>>> 7e9db32ca4e6a4bf449f5c0651567f7bdee34b37

  return (
    <>
      <Modal show={showUploadReportModal}>
        {<UploadTestReportForm onClose={handleModalToggle} />}
      </Modal>

      <Modal show={showFlahyRecoveryModal}>
        {<AddFlahyRecoveryOrder onClose={handleModalToggle} />}
      </Modal>

      <header className="flex justify-between items-center bg-white px-5 py-3">
        <div>
          {userType === "organization" || userType === "user" ? (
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
          ) : null}
        </div>
        <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
          {userType !== userTypeObj.user && (
            <div>
              <button
                className="bg-greenPrimary hover:bg-opacity-95 px-1 sm:px-[9px] py-[7px] rounded-md text-sm font-medium text-white flex items-center gap-1 sm:gap-2 justify-center sm:mr-2 md:mr-5"
                onClick={handleModalToggle}
              >
                <Image
                  src="/images/plus.svg"
                  alt="FashyBase"
                  title="FashyBase"
                  width={13}
                  height={13}
                  className="w-[13px]"
                />
                {userType === "organization"
                  ? ` ${t("orderText")}`
                  : ` ${t("reportText")}`}
              </button>
            </div>
          )}

          <LanguageSwitcher />

          <Notification notificationData={notificationData} />
          <ProfileMenu
            onLogout={handleLogout}
            onAccountSettings={handleAccountSettings}
          />
        </div>
      </header>
    </>
  );
}

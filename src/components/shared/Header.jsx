"use client";
import Modal from "@/ui/modals/Modal";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useCallback, useEffect, useState } from "react";
import UploadTestReportForm from "../admin/UploadReportForm";
import { useRouter } from "next/navigation";
import AddFlahyRecoveryOrder from "../organization/FlahyRecoveryOrderForm";
import Image from "next/image";
import ProfileMenu from "@/ui/miscelleneous/ProfileMenu";
import LanguageSwitcher from "./LanguageSwitch";
import { useTranslations } from "next-intl";
import Notification from "./Notification";
import fetchWrapper from "@/api/fetchWrapper";
import { notifications } from "@/api/apiRoutes";
import { handleLogout } from "@/utils/functions/helperFunctions";
import { adminRoutes, publicRoutes } from "@/utils/routes";
import { localstorageKeys } from "@/utils/constants";

const userTypeObj = {
  admin: "admin",
  organization: "lab",
  user: "user",
};

export default function Header() {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [showFlahyRecoveryModal, setShowFlahyRecoveryModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationData, setNotificationData] = useState([]);
  const [userType, setUserType] = useState();
  const t = useTranslations("Header");
  const router = useRouter();

  const getUserType = useCallback(() => {
    const userTypeCookie = getCookieInClient(localstorageKeys.userType);
    const decodedEncrypteduserType = decodeURIComponent(userTypeCookie);
    return decodedEncrypteduserType && applicationEnvironment === "production"
      ? decryptData(decodedEncrypteduserType)
      : userTypeCookie || null;
  }, [applicationEnvironment]);
  
  useEffect(() => {
    const type = getUserType();
    setUserType(type);
  }, [getUserType]);
  const getNotification = async () => {
    const response = await fetchWrapper(notifications.getNotification);
    setNotificationData(response?.data?.data ?? []);
    const unreadMessages = response?.data?.data.filter(
      (message) => !message.isRead
    );
    if (unreadMessages.length > 0) {
      setUnreadCount(unreadMessages.length);
    }
  };

  useEffect(() => {
    getNotification();
  }, []);

  const handleModalToggle = () => {
    if (userType === userTypeObj.admin) {
      setShowUploadReportModal((prev) => !prev);
    } else {
      setShowFlahyRecoveryModal((prev) => !prev);
    }
  };

  const handleAccountSettings = () =>
    router.push(`/${userType}${adminRoutes.accountSetting}`);

  return (
    <>
      <Modal show={showUploadReportModal}>
        <UploadTestReportForm
          onClose={handleModalToggle}
          setShowUploadReportModal={setShowUploadReportModal}
        />
      </Modal>

      <Modal show={showFlahyRecoveryModal}>
        <AddFlahyRecoveryOrder onClose={handleModalToggle} />
      </Modal>
      <header className="flex justify-between items-center bg-white px-5 py-3">
        <div>
          {userType === "user" ? (
            <div
              onClick={() => {
                router.push(publicRoutes.baseRoute);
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
        <div className="flex items-center gap-3 sm:gap-4 md:gap-8">
          {userType !== userTypeObj.user && (
            <div>
              <button
                className="bg-greenPrimary hover:bg-opacity-95 px-1 w-[36px] h-[36px] md:h-auto md:w-auto sm:px-[9px] py-[7px] rounded-md text-sm font-medium text-white flex items-center gap-1 sm:gap-2 justify-center"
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
                <span className="hidden md:inline">
                  {userType === "organization"
                    ? ` ${t("orderText")}`
                    : ` ${t("reportText")}`}
                </span>
              </button>
            </div>
          )}

          <LanguageSwitcher />

          <Notification
            notificationData={notificationData}
            unreadCount={unreadCount}
            setUnreadCount={setUnreadCount}
          />
          <ProfileMenu
            onLogout={handleLogout}
            onAccountSettings={handleAccountSettings}
          />
        </div>
      </header>
    </>
  );
}

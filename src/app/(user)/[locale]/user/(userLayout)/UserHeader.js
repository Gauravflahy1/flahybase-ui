"use client";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import ProfileMenu from "@/ui/miscelleneous/ProfileMenu";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/shared/LanguageSwitch";
import { handleLogout } from "@/utils/functions/helperFunctions";
import fetchWrapper from "@/api/fetchWrapper";
import { notifications } from "@/api/apiRoutes";
import Notification from "@/components/shared/Notification";
import { localstorageKeys } from "@/utils/constants";
import { publicRoutes } from "@/utils/routes";

export default function UserHeader() {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const [userType, setUserType] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationData, setNotificationData] = useState([]);
  const t = useTranslations("Header");
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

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
  const handleAccountSettings = () => router.push(`/${userType}/my-account`);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const notificationRequest = await fetchWrapper(
          `${notifications.getNotification}`
        );
        if (notificationRequest && notificationRequest.data.data.length) {
          const unreadMessages = notificationRequest.data.data.filter(
            (message) => !message.isRead
          );
          setUnreadCount(unreadMessages.length);
          setNotificationData(notificationRequest.data.data || []);
        }
      } catch (e) {
        console.error("Error fetching notifications:", e);
      }
    };

    fetchNotifications();
  }, []);

  const handleRouting = () => {
    router.push(publicRoutes.baseRoute);
  };

  return (
    <>
      <header className="flex justify-between items-center bg-white px-5 py-3">
        <div onClick={handleRouting}>
          
         <div className="flex items-center logo">
         <Image
            src="/images/flahybaseIcon.png"
            alt="flahyrecovery"
            title="flahyrecovery"
            width={50}
            height={30}
            className="w-[115px] sm:w-[60px] hidden sm:block cursor-pointer"
          />  
          <p className='hidden lg:block'><b>FLAHY</b>RECOVERY™</p>
         </div>
          <Image
            src="/images/flahybaseIcon.png"
            alt="flahyrecovery"
            title="flahyrecovery"
            width={50}
            height={42}
            className="w-[50px] sm:hidden cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-4">
          {/* <LanguageSwitcher /> */}

          <Notification
            notificationData={notificationData || []}
            unreadCount={unreadCount}
            setUnreadCount={setUnreadCount}
          />

          <ProfileMenu
            onLogout={handleLogout}
            onAccountSettings={handleAccountSettings}
          />
        </div>
      </header>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}

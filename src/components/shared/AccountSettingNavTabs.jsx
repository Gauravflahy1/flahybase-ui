import { activeTabs } from "@/utils/constants";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useTranslations } from "use-intl";

const AccountSettingNavTabs = ({ setActiveTab, activeTab }) => {
  const t = useTranslations();
  const [userType, setuserType] = useState("user")

  useEffect(() => {
    const user = getCookieInClient('user_type')
    setuserType(user)
  }, [activeTab])

  return (
    <div className="pl-0 md:pl-4 flex border-b border-[#F3F3F3] mb-4 color-lightBlack gap-5 font-medium justify-center sm:justify-start flex-wrap xs:flex-nowrap">
      <button
        onClick={() => setActiveTab(activeTabs.profile)}
        className={`text-center p-2 ${activeTab === activeTabs.profile
          ? "border-primary border-b-4"
          : "border-transparent border-b-4"
          }`}
      >
        <span className={`inline-flex items-center ${activeTab === activeTabs.profile ? "text-primary" : ""}`}>
          <span className="mr-2">
            <Image
              src={
                activeTab === activeTabs.profile
                  ? "/images/profile_new_icon_active.svg"
                  : "/images/profile_new_icon.svg"
              }
              alt="Logo"
              width={26}
              height={26}
            />
          </span>
          {t("AdminAccountSettings.Profile.heading")}
        </span>
      </button>
      <button
        onClick={() => setActiveTab(activeTabs.changePassword)}
        className={`text-center p-2  ${activeTab === activeTabs.changePassword
          ? "border-primary border-b-4"
          : "border-transparent border-b-4"
          }`}
      >

        <span className={`inline-flex items-center ${activeTab === activeTabs.changePassword ? "text-primary" : ""}`}>
          <span className="mr-2">
            <Image
              src={
                activeTab === activeTabs.changePassword
                  ? "/images/update_password_icon_active.svg"
                  : "/images/update_password_icon.svg"
              }
              alt="Logo"
              width={26}
              height={26}
            />
          </span>
          {t("AdminAccountSettings.ChangePassword.heading")}
        </span>
      </button>
      {userType != "user" && <button
        onClick={() => setActiveTab(activeTabs.twoFactorAuthentication)}
        className={`text-center p-2  ${activeTab === activeTabs.twoFactorAuthentication
          ? "border-primary border-b-4"
          : "border-transparent border-b-4"
          }`}
      >

        <span className={`inline-flex items-center ${activeTab === activeTabs.twoFactorAuthentication ? "text-primary" : ""}`}>
          <span className="mr-2">
            <Image
              src={
                activeTab === activeTabs.twoFactorAuthentication
                  ? "/images/two-fa-icon-active.svg"
                  : "/images/two-fa-icon.svg"
              }
              alt="Logo"
              width={26}
              height={26}
            />
          </span>
          {t("AdminAccountSettings.ChangePassword.twoFactorAuthText")}
        </span>
      </button>}
    </div>
  );
};

export default AccountSettingNavTabs;

import { activeTabs } from "@/utils/constants";
import Image from "next/image";
import React from "react";
import { useTranslations } from "use-intl";

const AccountSettingNavTabs = ({ setActiveTab, activeTab }) => {
  const t = useTranslations();
  return (
    <div className="pl-4 flex border-b border-[#F3F3F3] mb-4 color-lightBlack gap-5 font-medium">
      <button
        onClick={() => setActiveTab(activeTabs.profile)}
        className={`text-center p-2 ${activeTab === activeTabs.profile
          ? "border-primary border-b-4"
          : "border-transparent border-b-4"
          }`}
      >
        <span className="inline-flex items-center">
          <span className="mr-2">
            <Image
              src={
                activeTab === activeTabs.profile
                  ? "/images/profile-icon-active.svg"
                  : "/images/profile.svg"
              }
              alt="Logo"
              width={20}
              height={20}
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

        <span className="inline-flex items-center">
          <span className="mr-2">
            <Image
              src={
                activeTab === activeTabs.changePassword
                  ? "/images/password-icon-active.svg"
                  : "/images/ChangePassword.svg"
              }
              alt="Logo"
              width={15}
              height={15}
            />
          </span>
          {t("AdminAccountSettings.ChangePassword.heading")}
        </span>
      </button>
    </div>
  );
};

export default AccountSettingNavTabs;

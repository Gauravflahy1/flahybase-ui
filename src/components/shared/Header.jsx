"use client";
import fetchWrapper from "@/api/fetchWrapper";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Modal from "@/ui/modals/Modal";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useState } from "react";
import UploadTestReportForm from "../admin/UploadReportForm";
import { useRouter } from "next/navigation";
import AddFlahyRecoveryOrder from "../organization/FlahyRecoveryOrderForm";
import Image from "next/image";

const userTypeObj = {
  admin: "admin",
  organization: "lab",
  user: "user",
};

export default function Header() {
  const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT;
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [showFlahyRecoveryModal, setShowFlahyRecoveryModal] = useState(false);
  const router = useRouter();
  const getUserType = () => {
    const userTypeCookie = getCookieInClient("user_type");
    const decodedEncrypteduserType = decodeURIComponent(userTypeCookie);
    return decodedEncrypteduserType && applicationEnvironment === "production"
      ? decryptData(decodedEncrypteduserType)
      : userTypeCookie || null;
  };
  const userType = getUserType();

  const handleModalToggle = () => {
    if (userType === userTypeObj.admin) {
      setShowUploadReportModal((prev) => !prev);
    } else if (userType === "organization") {
      setShowFlahyRecoveryModal((prev) => !prev);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetchWrapper(
        `/api/auth/${userTypeObj[userType]}/logout`,
        {
          method: "POST",
          body: null,
        }
      );
      if (response.status === 200) {
        document.cookie =
          "user_type=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        document.cookie =
          "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        router.refresh();
      }
    } catch (error) {
      console.error("Error during POST request:", error); // Handle any errors
    }
  };

  return (
    <>
      <Modal show={showUploadReportModal}>
        {<UploadTestReportForm onClose={handleModalToggle} />}
      </Modal>

      <Modal show={showFlahyRecoveryModal}>
        {<AddFlahyRecoveryOrder onClose={handleModalToggle} />}
      </Modal>

      <header className='flex justify-end items-center p-4 bg-white shadow'>
        <div className='flex items-center gap-4'>
          {userType !== userTypeObj.user && (
            <div className='w-[200px]'>
              <PrimaryButton
                bgColour='bg-greenPrimary'
                onClick={handleModalToggle}>
                {userType === "organization"
                  ? "+ Flahy Recovery Order"
                  : "+ Upload test Report"}
              </PrimaryButton>
            </div>
          )}

          <Image
            src={"/multiLangIcon.svg"}
            alt='multiLang'
            width={20}
            height={20}
          />
          <Image
            src={"/bellIcon.svg"}
            alt='bell'
            width={15}
            height={15}
          />
          <div className='flex shadow-md justify-between w-14 rounded-xl p-1'>
            <Image
              src={"/profileIcon.png"}
              alt='profile'
              width={25}
              height={25}
            />
            <Image
              src={"/setting.svg"}
              alt='settings'
              width={15}
              height={15}
            />
          </div>
        </div>
      </header>
    </>
  );
}

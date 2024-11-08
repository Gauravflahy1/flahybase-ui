"use client";
import fetchWrapper from "@/api/fetchWrapper";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Modal from "@/ui/modals/Modal";
import { decryptData } from "@/utils/functions/encryption";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useState } from "react";
import UploadTestReportForm from "../admin/UploadReportForm";
import { useRouter } from "next/navigation";

const userTypeObj = {
  admin: "admin",
  organization: "lab",
  user: "user",
};

export default function Header() {
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const router = useRouter();

  const handleModalToggle = () => {
    setShowUploadReportModal((prev) => !prev);
  };

  const handleLogout = async () => {
    const userTypeCookie = getCookieInClient("user_type");
    const decodedEncrypteduserType = decodeURIComponent(userTypeCookie);
    const userType = decodedEncrypteduserType
      ? decryptData(decodedEncrypteduserType)
      : null;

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

      <header className='flex justify-end items-center p-4 bg-white shadow'>
        <div className='flex items-center gap-4'>
          <PrimaryButton onClick={handleModalToggle}>
            +Upload test Report
          </PrimaryButton>

          <button className='bg-gray-200 p-2 rounded-full'>En</button>
          <button className='bg-gray-200 p-2 rounded-full'>🔔</button>
          <span onClick={() => handleLogout()}>John</span>
          <span>Settings</span>
        </div>
      </header>
    </>
  );
}

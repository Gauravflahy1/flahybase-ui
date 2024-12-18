import { adminApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import { getFirstLetter, localstorageKeys, userTypes } from "@/utils/constants";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import Modal from "../modals/Modal";
import TermsAndConditionsContent from "@/app/[locale]/(terms-condition-privacy-policy)/terms-condition/content";

export default function ProfileMenu({ onLogout, onAccountSettings }) {
  const isLoggedInUser = getCookieInClient(localstorageKeys.token);
  const userType = getCookieInClient(localstorageKeys.userType);
  const user = JSON.parse(getCookieInClient(localstorageKeys.user) || null);
  const t = useTranslations("Header");
  const commonT = useTranslations();
  const menuRef = useRef(null);
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState({first_name:'?'});
  const [isTermsCondition, setIsTermsCondition] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };
  useEffect(() => {
    fetchUserDetails();
  }, []);

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogin = () => router.push(`${patientRoutes.login}`);
  const fetchUserDetails = async () => {

    try {
      const data = await fetchWrapper(adminApiRoutes.userProfile);
      if (data.status == 412) {
        setIsTermsCondition(true)
        return
      }
      if (data.errors) {
        toast.error(data.errors[0]?.message);
        return;
      }
      setUserData(data?.user);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={toggleMenu}
        className="rounded-full bg-white focus:outline-none h-[52px] w-[92px] border border-[#D8E8D4] p-[6px]"
      >
        <div className="flex bg-white justify-between items-center rounded-xl w-full">
          <div className="flex items-center gap-3 ">
            <span className="text-base font-bold min-w-10 w-10 h-10 rounded-full flex justify-center items-center bg-[#75BAD8] text-white leading-7">
              {getFirstLetter(
                userData?.first_name || userData?.name || user?.name
              )}
            </span>
          </div>
          <Image
            src={"/setting.svg"}
            alt="settings"
            width={22}
            height={22}
            className="w-[22px] h-[22px] rounded-lg overflow-hidden object-cover"
          />
        </div>
      </button>

      {isOpen && (
        <div className="popover-custom absolute px-3 right-0 mt-2 w-[253px] bg-white rounded-md shadow-lg border border-gray">
          <ul className="py-2">
            {isLoggedInUser && (
              <div>
                {userType === userTypes.user ? (
                  <li>
                    <div className=" text-sm font-medium text-textLight pt-1">
                      <span>{commonT("LAB.LAB_PATIENT.customerID")} : </span>
                      <b className="text-primary  font-semibold">
                        {user?.flahybase_id}
                      </b>
                    </div>
                  </li>
                ) : null}
                <li className="border-b border-gray">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onAccountSettings();
                    }}
                    className="flex items-center py-3 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left"
                  >
                    <Image
                      src="/accountSettings.svg"
                      alt="Account Settings Icon"
                      width={15}
                      height={15}
                      className="mr-2"
                    />
                    {t("accountSettings")}
                  </button>
                </li>
              </div>
            )}
            <li>
              <button
                onClick={isLoggedInUser ? onLogout : handleLogin}
                className="flex items-center py-2 text-sm font-medium text-textLight hover:bg-gray-100 w-full text-left"
              >
                <Image
                  src="/logout.svg"
                  alt="Logout Icon"
                  width={15}
                  height={15}
                  className="mr-2"
                />

                {isLoggedInUser
                  ? t("logout")
                  : commonT("AdminLogin.loginButtonText")}
              </button>
            </li>
          </ul>
        </div>
      )}
      <Modal show={isTermsCondition}>
        <div className="fixed inset-0 flex items-center justify-center p-4 bg-black bg-opacity-30">
          <div className="bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg max-h-[90vh] overflow-y-auto">
            <TermsAndConditionsContent setIsTermsCondition={setIsTermsCondition} />
          </div>
        </div>
      </Modal>
    </div>
  );
}

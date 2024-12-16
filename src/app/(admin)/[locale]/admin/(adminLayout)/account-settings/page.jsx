"use client";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { profileValidationSchema } from "@/utils/validationSchemas/account-settings-schema";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { adminApiRoutes } from "@/api/apiRoutes";
import {
  activeTabs,
  changePassswordTab,
  localstorageKeys,
  profileTab,
  userTypes,
} from "@/utils/constants";
import ChangePassword from "@/components/shared/ChangePassword";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import AccountSettingNavTabs from "@/components/shared/AccountSettingNavTabs";
import {
  deleteCookieInClient,
  getCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { isValidNumber } from "@/utils/regex";
import TwoFactorAuthSettings from "@/components/shared/TwoFactorAuthSetings";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const responseT = useTranslations("responses");
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const router = useRouter();
  const [userData, setUserData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const userType = getCookieInClient(localstorageKeys.userType);

  const fetchUserDetails = useCallback(async () => {
    try {
      const data = await fetchWrapper(adminApiRoutes.userProfile);
      if (data.errors) {
        toast.error(data.errors[0]?.message);
        return;
      }
      setUserData(data?.user);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    }
  }, [responseT]);
  
  useEffect(() => {
    if (activeTab === profileTab) {
      fetchUserDetails();
    }
  }, [activeTab, fetchUserDetails]);

  const updateUserDetails = async (values) => {
    setIsLoading(true);
    try {
      const response = await fetchWrapper(
        `${adminApiRoutes.userUpdate}/${userData.id}`,
        {
          method: "PUT",
          body: JSON.stringify(values),
        }
      );
      if (response.errors) {
        toast.error(response.errors[0]?.message);
        return;
      }
      toast.success(response.message);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    } finally {
      setIsLoading(false);
    }
  };
  const resetPassword = async (values) => {
    setIsLoading(true);
    try {
      const response = await fetchWrapper(adminApiRoutes.resetPassword, {
        method: "POST",
        body: JSON.stringify(values),
      });
      if (response.errors) {
        toast.error(response.errors[0]?.message);
        return;
      }
      toast.success(response.message);
      setTimeout(() => {
        sessionStorage.clear();
        deleteCookieInClient(localstorageKeys.userType);
        deleteCookieInClient(localstorageKeys.token);
        router.refresh();
      }, 500);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-77px)] bg-gray-100 flex-col p-4 flex justify-center items-center text-black">
      <div className="w-full">
        <HeaderWithBackButton heading={t("heading")} />
      </div>
      <div className="flex flex-col min-h-[calc(100vh-213px)] bg-white rounded-lg w-full pt-4">
        <AccountSettingNavTabs
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />
        <div className="p-4 flex-1">
          {activeTab === profileTab && (
            <Formik
              initialValues={{
                first_name: userData?.first_name ?? "",
                contact: userData?.contact ?? "",
                email: userData?.email ?? "",
              }}
              enableReinitialize
              validationSchema={profileValidationSchema(t)}
              onSubmit={(values) => {
                const changedValues = Object.keys(values).reduce((acc, key) => {
                  if (values[key] !== userData[key]) {
                    acc[key] = values[key];
                  }
                  return acc;
                }, {});

                updateUserDetails(changedValues);
              }}
            >
              {() => (
                <Form className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                  <div className="flex flex-col">
                    <label
                      htmlFor="first_name"
                      className="block text-sm font-medium text-lightBlack pb-2"
                    >
                      {t("Profile.form.name")}
                    </label>
                    <Field
                      name="first_name"
                      type="text"
                      placeholder={t("Profile.namePlaceholder")}
                      className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
                    />
                    <ErrorMessage
                      name="first_name"
                      component="div"
                      className="text-red-500 text-xs font-medium mt-1"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="contact"
                      className="block text-sm font-medium text-lightBlack pb-2"
                    >
                      {t("Profile.form.phone")}
                    </label>
                    <Field
                      name="contact"
                      type="text"
                      maxLength={10}
                      onInput={(e) => {
                        e.target.value = e.target.value
                          .replace(isValidNumber, "")
                          .slice(0, 10);
                      }}
                      placeholder={t("Profile.phonePlaceholder")}
                      className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
                    />
                    <ErrorMessage
                      name="contact"
                      component="div"
                      className="text-red-500 text-xs font-medium mt-1"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-lightBlack pb-2"
                    >
                      {t("Profile.form.email")}
                    </label>
                    <Field
                      name="email"
                      type="email"
                      disabled
                      placeholder={t("Profile.emailPlaceholder")}
                      className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-xs font-medium mt-1"
                    />
                  </div>
                  <div className="md:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      className="bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-darkGreen"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <CircularProgressLoader />
                      ) : (
                        `${t("Profile.saveButton")}`
                      )}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          )}

          {activeTab === changePassswordTab && <ChangePassword />}
          {userType != userTypes.user &&
            activeTab === activeTabs.twoFactorAuthentication && (
              <TwoFactorAuthSettings />
            )}
        </div>
      </div>
    </div>
  );
}

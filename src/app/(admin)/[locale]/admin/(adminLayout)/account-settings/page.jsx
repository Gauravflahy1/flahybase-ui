"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  passwordValidationSchema,
  profileValidationSchema,
} from "@/utils/validationSchemas/account-settings-schema";
import fetchWrapper from "@/api/fetchWrapper";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { adminApiRoutes } from "@/api/apiRoutes";
import { changePassswordTab, profileTab } from "@/utils/constants";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const responseT = useTranslations("responses");
  const [activeTab, setActiveTab] = useState("profile");
  const router = useRouter();
  const [userData, setUserData] = useState({});
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    activeTab === profileTab && fetchUserDetails();
  }, [activeTab]);

  const fetchUserDetails = async () => {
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
  };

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
        document.cookie =
          "user_type=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        document.cookie =
          "auth_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
        router.refresh();
      }, 500);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-77px)] bg-gray-100 flex flex-col gap-4 p-4 flex justify-center items-center text-black">
      <div className="flex items-center gap-2 text-black bg-white p-6 rounded-lg w-full">
        <button
          onClick={() => router.back(-1)}
          // className="bg-gray-100 px-3 py-2 border rounded disabled:opacity-50"
        >
          <Image
            className="cursor-pointer"
            src="/images/back-arrow.svg"
            alt="back-arrow"
            width={40}
            height={40}
          />
        </button>
        <div className="text-2xl font-semibold">{t("heading")}</div>
      </div>
      <div className="flex flex-col min-h-[calc(100vh-213px)] bg-white rounded-lg w-full pt-4">
        <div className="pl-4 flex border-b border-[#F3F3F3] mb-4 color-lightBlack gap-5 font-medium">
          <button
            onClick={() => setActiveTab("profile")}
            className={`text-center p-2 ${
              activeTab === profileTab
                ? "border-primary border-b-4"
                : "border-transparent border-b-4"
            }`}
          >
            <span className="inline-flex items-center">
              <span className="mr-2">
                <Image
                  src="/images/profile.svg"
                  alt="Logo"
                  width={20}
                  height={20}
                />
              </span>{" "}
              {t("Profile.heading")}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("change-password")}
            className={`text-center p-2  ${
              activeTab === changePassswordTab
                ? "border-primary border-b-4"
                : "border-transparent border-b-4"
            }`}
          >
            <span className="inline-flex items-center">
              <span className="mr-2">
                <Image
                  src="/images/ChangePassword.svg"
                  alt="Logo"
                  width={15}
                  height={15}
                />
              </span>{" "}
              {t("ChangePassword.heading")}
            </span>
          </button>
        </div>

        {activeTab === profileTab && (
          <Formik
            initialValues={{
              first_name: userData?.name ?? "",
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
              <Form className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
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

        {activeTab === changePassswordTab && (
          <Formik
            initialValues={{
              current_password: "",
              new_password: "",
              confirm_password: "",
            }}
            validationSchema={passwordValidationSchema(t)}
            onSubmit={(values) => {
              resetPassword(values);
            }}
          >
            {() => {
              return (
                <Form className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
                  <div className="flex flex-col">
                    <label
                      htmlFor="current_password"
                      className="block text-sm font-medium text-lightBlack pb-2"
                    >
                      {t("ChangePassword.currentPasswordPlaceholder")}
                    </label>
                    <Field
                      name="current_password"
                      type="password"
                      placeholder={t(
                        "ChangePassword.currentPasswordPlaceholder"
                      )}
                      className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
                    />
                    <ErrorMessage
                      name="current_password"
                      component="div"
                      className="text-red-500 text-xs font-medium mt-1"
                    />
                  </div>
                  {/* Todo */}
                  <div></div>

                  <div className="flex flex-col relative">
                    <label
                      htmlFor="new_password"
                      className="block text-sm font-medium text-lightBlack pb-2"
                    >
                      {t("ChangePassword.newPasswordPlaceholder")}
                    </label>
                    <div className="relative">
                      <Field
                        name="new_password"
                        type={showNewPassword ? "text" : "password"}
                        placeholder={t("ChangePassword.newPasswordPlaceholder")}
                        className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                      >
                        <Image
                          src={showNewPassword ? eyeOpenIcon : eyeClosedIcon}
                          alt="Toggle Password Visibility"
                          width={18}
                          height={18}
                        />
                      </button>
                    </div>
                    <ErrorMessage
                      name="new_password"
                      component="div"
                      className="text-red-500 text-xs font-medium mt-1"
                    />
                  </div>

                  <div className="flex flex-col relative">
                    <label
                      htmlFor="confirm_password"
                      className="block text-sm font-medium text-lightBlack pb-2"
                    >
                      {t("ChangePassword.confirmPasswordPlaceholder")}
                    </label>
                    <div className="relative">
                      <Field
                        name="confirm_password"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder={t(
                          "ChangePassword.confirmPasswordPlaceholder"
                        )}
                        className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        <Image
                          src={
                            showConfirmPassword ? eyeOpenIcon : eyeClosedIcon
                          }
                          alt="Toggle Password Visibility"
                          width={18}
                          height={18}
                        />
                      </button>
                    </div>
                    <ErrorMessage
                      name="confirm_password"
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
                        `${t("ChangePassword.changePasswordButton")}`
                      )}
                    </button>
                  </div>
                </Form>
              );
            }}
          </Formik>
        )}
      </div>
    </div>
  );
}

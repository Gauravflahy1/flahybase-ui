"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  changePasswordRequest,
  updateUserProfileRequest,
} from "@/actions/userLogin/login";
import { getValidPayload } from "@/utils";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { toast } from "react-toastify";
import { activeTabs } from "@/utils/constants";
import fetchWrapper from "@/api/fetchWrapper";
import { adminApiRoutes } from "@/api/apiRoutes";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { noSpacesRegex } from "@/utils/regex";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const responseT = useTranslations("responses");
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState({});
  const loggedInUser = JSON.parse(getCookieInClient("user"));
  const router = useRouter();

  // user profile Validation
  const profileValidationSchema = Yup.object().shape({
    first_name: Yup.string()
      .matches(noSpacesRegex, t("Profile.form.nameError"))
      .required(t("Profile.form.nameRequired")),
    contact: Yup.string()
      .matches(/^[0-9]+$/, t("Profile.form.phoneError"))
      .required(t("Profile.form.phoneRequired"))
      .max(10, "Phone number must be at least 10 digits")
      .min(10, "Phone number must be at least 10 digits"),
    email: Yup.string()
      .trim()
      .email(t("Profile.form.emailError"))
      .required(t("Profile.form.emailRequired")),
  });

  //reset password validation
  const passwordValidationSchema = Yup.object().shape({
    current_password: Yup.string().required(
      t("ChangePassword.form.currentPasswordRequired")
    ),
    new_password: Yup.string()
      .min(6, t("ChangePassword.form.passwordLength"))
      .required(t("ChangePassword.form.newPasswordRequired")),
    confirm_password: Yup.string()
      .oneOf(
        [Yup.ref("new_password")],
        t("ChangePassword.form.passwordMismatch")
      )
      .required(t("ChangePassword.form.confirmPasswordRequired")),
  });

  useEffect(() => {
    activeTab === activeTabs.profile && fetchUserDetails();
  }, [activeTab]);

  const fetchUserDetails = async () => {
    try {
      const data = await fetchWrapper('/api/user/profile');
      console.log({ data })
      if (data.errors) {
        toast.error(data.errors[0]?.message);
        return;
      }
      setUserData(data?.user);
    } catch (error) {
      toast.error(error || `An Error occurred! `);
    }
  };

  // Formik instances
  const profileFormik = useFormik({
    initialValues: {
      first_name: userData?.name ?? "",
      contact: userData?.contact ?? "",
      email: userData?.email ?? "",
    },
    enableReinitialize: true,
    validationSchema: profileValidationSchema,
    onSubmit: async (values) => {
      const changedValues = Object.keys(values).reduce((acc, key) => {
        if (values[key] !== userData[key]) {
          acc[key] = values[key];
        }
        return acc;
      }, {});

      updateUserDetails(changedValues);
    },
  });

  const passwordFormik = useFormik({
    initialValues: {
      current_password: "",
      new_password: "",
      confirm_password: "",
    },
    validationSchema: passwordValidationSchema,
    onSubmit: async (values) => {
      resetPassword(values);
    },
  });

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
    <div className="bg-gray-100 p-4 flex flex-col justify-start">
      <div className="flex items-center gap-2 text-black bg-white p-6 rounded-lg w-full mb-4">
        <button
          onClick={() => router.push('/organization/dashboard')}
        >
          <Image src='/images/back-arrow.svg' alt="back-arrow" width={40} height={40} />
        </button>
        <h2 className="text-xl font-bold text-black">{t("heading")}</h2>
      </div>
      <div className="flex flex-col min-h-[calc(100vh-213px)] bg-white rounded-lg w-full pt-4">
        <div className="pl-4 flex border-b border-[#F3F3F3] mb-4 color-lightBlack gap-5 font-medium">
          <button
            onClick={() => setActiveTab(activeTabs.profile)}
            className={`text-center p-2 ${activeTab === activeTabs.profile ? "border-primary border-b-4" : "border-transparent border-b-4"
              }`}
          >
            <span className="inline-flex items-center">
              <span className="mr-2">
                <Image src="/images/profile.svg" alt="Logo" width={20} height={20} />
              </span>{" "}
              {t("Profile.heading")}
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

        <div className="p-4 flex-1">
          {activeTab === activeTabs.profile && (
            <form
              onSubmit={profileFormik.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <InputField
                name="first_name"
                label={t("Profile.form.name")}
                type="text"
                placeholder="Name"
                value={profileFormik.values.first_name}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
                disabled={userData?.name}
              />
              <InputField
                name="contact"
                type="text"
                label={t("Profile.form.phone")}
                placeholder={t("Profile.phonePlaceholder")}
                value={profileFormik.values.contact}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
              />
              <InputField
                name="email"
                type="email"
                label={t("Profile.form.email")}
                placeholder={t("Profile.emailPlaceholder")}
                value={profileFormik.values.email}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
                disabled={userData.email}
              />
              <InputField
                name="location"
                type="text"
                label="Location"
                placeholder="Location"
                value={profileFormik.values.location}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}

              />
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-darkGreen">   {isLoading ? <CircularProgressLoader /> : `${t("Profile.saveButton")}`}</button>
              </div>
            </form>
          )}

          {activeTab === activeTabs.changePassword && (
            <form
              onSubmit={passwordFormik.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <InputField
                name="current_password"
                type="password"
                label={t("ChangePassword.currentPasswordPlaceholder")}
                placeholder={t("ChangePassword.currentPasswordPlaceholder")}
                value={passwordFormik.values.current_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.errors.current_password}
                touched={passwordFormik.touched.current_password}
              />
              <InputField
                name="new_password"
                type="password"
                label={t("ChangePassword.newPasswordPlaceholder")}
                placeholder={t("ChangePassword.newPasswordPlaceholder")}
                value={passwordFormik.values.new_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.errors.new_password}
                touched={passwordFormik.touched.new_password}
              />
              <InputField
                name="confirm_password"
                type="password"
                label={t("ChangePassword.confirmPasswordPlaceholder")}
                placeholder={t("ChangePassword.confirmPasswordPlaceholder")}
                value={passwordFormik.values.confirm_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.errors.confirm_password}
                touched={passwordFormik.touched.confirm_password}
              />
              <div className="md:col-span-2 flex justify-end">
                <button type="submit" className="bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-darkGreen"> {isLoading ? (<CircularProgressLoader />) : (`${t("ChangePassword.changePasswordButton")}`)}</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

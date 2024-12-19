"use client";
import { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import { useFormik } from "formik";
import * as Yup from "yup";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { toast } from "react-toastify";
import { activeTabs } from "@/utils/constants";
import fetchWrapper from "@/api/fetchWrapper";
import { adminApiRoutes } from "@/api/apiRoutes";
import { useTranslations } from "next-intl";
import { noSpacesRegex } from "@/utils/regex";
import ChangePassword from "@/components/shared/ChangePassword";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import AccountSettingNavTabs from "@/components/shared/AccountSettingNavTabs";
import TwoFactorAuthSetings from "@/components/shared/TwoFactorAuthSetings";
import { getValidPayload } from "@/utils";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const responseT = useTranslations("responses");
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState({});

  // user profile Validation
  const profileValidationSchema = Yup.object().shape({
    name: Yup.string()
      .matches(noSpacesRegex, t("Profile.form.nameError"))
      .required(t("Profile.form.nameRequired")),
    contact: Yup.string()
      .matches(/^[0-9]+$/, t("Profile.form.phoneError"))
      .required(t("Profile.form.phoneRequired"))
      .max(10, t("Profile.form.validPhone"))
      .min(10, t("Profile.form.validPhone")),
    email: Yup.string()
      .trim()
      .email(t("Profile.form.emailError"))
      .required(t("Profile.form.emailRequired")),
  });

  useEffect(() => {
    activeTab === activeTabs.profile && fetchUserDetails();
  }, [activeTab]);

  const fetchUserDetails = async () => {
    try {
      const data = await fetchWrapper(`${adminApiRoutes.userProfile}`);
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
      name: userData?.name ?? "",
      contact: userData?.contact ?? "",
      email: userData?.email ?? "",
    },
    enableReinitialize: true,
    validationSchema: profileValidationSchema,
    onSubmit: async (values) => {
      const changedValues = getValidPayload(values);

      updateUserDetails(changedValues);
    },
  });

  const updateUserDetails = async (values) => {
    setIsLoading(true);
    try {
      const response = await fetchWrapper(
        `/api/lab/${userData.id}`,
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
  return (
    <div className="bg-gray-100 p-4 flex flex-col justify-start">
      <HeaderWithBackButton heading={t("heading")} />
      <div className="flex flex-col min-h-[calc(100vh-213px)] bg-white rounded-lg w-full pt-4">
        <AccountSettingNavTabs
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />

        <div className="p-4 flex-1">
          {activeTab === activeTabs.profile && (
            <form
              onSubmit={profileFormik.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <InputField
                name="name"
                label={t("Profile.form.name")}
                type="text"
                placeholder="Name"
                value={profileFormik.values.name}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
                error={profileFormik.errors.name}
                touched={profileFormik.touched.name}
              />
              <InputField
                name="contact"
                type="text"
                label={t("Profile.form.phone")}
                placeholder={t("Profile.phonePlaceholder")}
                value={profileFormik.values.contact}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
                error={profileFormik.errors.contact}
                touched={profileFormik.touched.contact}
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
                error={profileFormik.errors.email}
                touched={profileFormik.touched.email}
              />
              <InputField
                name="location"
                type="text"
                label="Location"
                placeholder="Location"
                value={profileFormik.values.location}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
                error={profileFormik.errors.location}
                touched={profileFormik.touched.location}
              />
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-darkGreen"
                >
                  {" "}
                  {isLoading ? (
                    <CircularProgressLoader />
                  ) : (
                    t("Profile.saveButton")
                  )}
                </button>
              </div>
            </form>
          )}
          {activeTab === activeTabs.changePassword && <ChangePassword />}
          {activeTab === activeTabs.twoFactorAuthentication && <TwoFactorAuthSetings />}
        </div>
      </div>
    </div>
  );
}

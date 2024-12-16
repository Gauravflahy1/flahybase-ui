"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import { useFormik } from "formik";
import * as Yup from "yup";
import { updateUserProfileRequest } from "@/actions/userLogin/login";
import { toast } from "react-toastify";
import { activeTabs, gender } from "@/utils/constants";
import { useTranslations } from "next-intl";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import dayjs from "dayjs";
import ChangePassword from "@/components/shared/ChangePassword";
import AccountSettingNavTabs from "@/components/shared/AccountSettingNavTabs";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { adminApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const patientT = useTranslations("adminAddNewPatient");
  const formT = useTranslations("patientModule");
  const [userData, setUserData] = useState({});
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUserDetails();
  }, []);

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

  // Formik validation schema for change password form
  const validationSchemaProfile = Yup.object({
    name: Yup.string().required(t("Profile.form.nameRequired")),
    phoneNumber: Yup.string().required(t("Profile.form.phoneRequired")),
  });

  const formikProfile = useFormik({
    initialValues: {
      name: "",
      phoneNumber: "",
      middleName: "",
      customerId: "",
      dob: "",
      gender: "",
    },
    validationSchema: validationSchemaProfile,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const updatedProfileData = {
          first_name: values.name,
          contact: values.phoneNumber,
          location: values.location,
          gender: values.gender,
          date_of_birth: values.dob,
          flahybase_id: values.customerId,
        };
        // request for updated user profile
        const response = await updateUserProfileRequest(
          updatedProfileData,
          loggedInUser.id
        );
        if (response) {
          // display errors in toaster
          if (response.errors) {
            toast.error(response?.errors[0]?.message);
            return;
          }
          // Show success message or redirect to dashboard
          toast.success(response.message);
        }
        // Reset form
      } catch (error) {
        // Handle error response
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    formikProfile.setValues({
      ...formikProfile.values,
      name: userData.first_name,
      phoneNumber: userData.contact,
      middleName: userData.middle_name,
      dob: dayjs(userData.date_of_birth).format("YYYY-MM-DD"),
      gender: userData.gender,
    });
  }, [userData]);

  return (
    <div className="min-h-[calc(100vh-77px)]  bg-gray-100 p-4 flex flex-col justify-start">
      <HeaderWithBackButton heading={t("heading")} />
      <div className="bg-white  rounded-lg min-h-[calc(100vh-197px)] p-2">
        <AccountSettingNavTabs
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />

        <div className="p-4 flex-1">
          {activeTab === activeTabs.profile && (
            <form
              onSubmit={formikProfile.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <InputField
                label={formT("accountSettings.name")}
                name="name"
                type="text"
                value={formikProfile.values.name}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.name}
                touched={formikProfile.touched.name}
              />
              <InputField
                label={formT.rich("accountSettings.middleName", {
                  optional: "",
                })}
                name="middleName"
                type="text"
                value={formikProfile.values.middleName}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.middleName}
                touched={formikProfile.touched.middleName}
              />
              <InputField
                label={formT("accountSettings.contact")}
                name="phoneNumber"
                type="text"
                disabled
                value={formikProfile.values.phoneNumber}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.phoneNumber}
                touched={formikProfile.touched.phoneNumber}
              />
              <InputField
                label={formT("accountSettings.dateOfBirth")}
                name="dob"
                type="date"
                value={formikProfile.values.dob}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.dob}
                touched={formikProfile.touched.dob}
              />
              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm font-medium text-lightBlack pb-2"
                >
                  {patientT("form.labels.gender")}
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formikProfile.values.gender}
                  onChange={formikProfile.handleChange}
                  onBlur={formikProfile.handleBlur}
                  error={formikProfile.errors.gender}
                  touched={formikProfile.touched.gender}
                  className="w-full text-ms px-3 py-2 bg-[#F7F9FB]  rounded h-10 focus:outline-none cursor-pointer border border-inputBorder"
                >
                  <option className="display-style" value={""} disabled>
                    {patientT("form.genderOptions.default")}
                  </option>
                  {gender.map((item) => {
                    return (
                      <option
                        className="display-style"
                        key={`${item}-gender`}
                        value={item.value}
                      >
                        {patientT(`form.genderOptions.${item.label.toLowerCase()}`)}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <div className="w-28">
                  <PrimaryButton type={"submit"}>
                    {loading ? <CircularProgressLoader /> : `${patientT('form.submitButton')}`}
                  </PrimaryButton>
                </div>
              </div>
            </form>
          )}

          {activeTab === activeTabs.changePassword && <ChangePassword />}
        </div>
      </div>
    </div>
  );
}

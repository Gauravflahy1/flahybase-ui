"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  changePasswordRequest,
  updateUserProfileRequest,
} from "@/actions/userLogin/login";
import { toast } from "react-toastify";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { activeTabs, gender } from "@/utils/constants";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useTranslations } from "next-intl";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import dayjs from "dayjs";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const loggedInUser = JSON.parse(getCookieInClient("user") || null);
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Formik validation schema for change password form
  const validationSchema = Yup.object({
    currentPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string().required("New password is required"),
    confirmPassword: Yup.string()
      .required("Confirm password is required")
      .oneOf([Yup.ref("newPassword"), null], "Passwords must match"),
  });

  const validationSchemaProfile = Yup.object({
    name: Yup.string().required("Name is required"),
    phoneNumber: Yup.string().required("This field is required"),
    customerId: Yup.string().required("This field is required"),
  });

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setLoading(true);

      try {
        const response = await changePasswordRequest(
          values.currentPassword,
          values.newPassword,
          values.confirmPassword
        );

        if (response) {
          // Show success message or redirect to dashboard
          if (response.errors) {
            toast.error(response.errors[0].message);
            return;
          }
          // Reset form after successful update password
          toast.success(response.message);
          formik.resetForm();
        }

        // Reset form
      } catch (error) {
        // Handle error response
        console.log({ error });
        toast.error("An error occurred while changing password.");
      } finally {
        setLoading(false);
      }
    },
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
          formikProfile.resetForm();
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
      name: loggedInUser.first_name,
      phoneNumber: loggedInUser.contact,
      middleName: loggedInUser.middle_name,
      dob: dayjs(loggedInUser.date_of_birth).format("YYYY-MM-DD"),
      gender: loggedInUser.gender,
    });
  }, []);

  return (
    <div className="min-h-[calc(100vh-77px)]  bg-gray-100 p-4 flex flex-col justify-start">
      <HeaderWithBackButton heading={t("heading")} />
      <div className="bg-white  rounded-lg min-h-[calc(100vh-197px)] ">
        <div className="pl-4 flex border-b border-[#F3F3F3] mb-4 color-lightBlack gap-5 font-medium">
          <button
            onClick={() => setActiveTab(activeTabs.profile)}
            className={`text-center p-2 border-primary border-b-4 ${
              activeTab === activeTabs.profile
                ? ""
                : "text-center p-2 border-transparent border-b-4"
            }`}
          >
            <span className="inline-flex items-center mt-2">
              <span className="mr-2">
                <Image
                  width={20}
                  height={20}
                  alt="profile-icon"
                  src={"/images/profile.svg"}
                />
              </span>{" "}
              Profile
            </span>
          </button>
          <button
            onClick={() => setActiveTab(activeTabs.changePassword)}
            className={`text-center p-2 border-primary border-b-4${
              activeTab === activeTabs.changePassword
                ? ""
                : "text-center p-2 border-transparent border-b-4"
            }`}
          >
            <span className="inline-flex items-center mt-2">
              <span className="mr-2">
                <Image
                  width={20}
                  height={20}
                  alt="password-icon"
                  src={"/images/ChangePassword.svg"}
                />
              </span>{" "}
              Change Password
            </span>
          </button>
        </div>

        <div className="p-4 flex-1">
          {activeTab === activeTabs.profile && (
            <form
              onSubmit={formikProfile.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <InputField
                label="Name"
                name="name"
                type="text"
                value={formikProfile.values.name}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.name}
                touched={formikProfile.touched.name}
              />
              <InputField
                label="Middle Name"
                name="middleName"
                type="text"
                value={formikProfile.values.middleName}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.middleName}
                touched={formikProfile.touched.middleName}
              />
              <InputField
                label="Phone Number"
                name="phoneNumber"
                type="text"
                disabled
                value={formikProfile.values.phoneNumber}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.phoneNumber}
                touched={formikProfile.touched.phoneNumber}
              />
              {/* <InputField
                name="customerId"
                label="Customer Id"
                type="text"
                value={formikProfile.values.customerId}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={formikProfile.errors.customerId}
                touched={formikProfile.touched.customerId}
              /> */}
              <InputField
                label="Date of Birth"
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
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formikProfile.values.gender}
                  onChange={formikProfile.handleChange}
                  onBlur={formikProfile.handleBlur}
                  error={formikProfile.errors.gender}
                  touched={formikProfile.touched.gender}
                  className="font-medium text-sm border py-[11px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none bg-white"
                >
                  <option className="display-style" value={""} disabled>
                    {"Select gender"}
                  </option>
                  {gender.map((item) => {
                    return (
                      <option
                        className="display-style"
                        key={`${item}-gender`}
                        value={item.value}
                      >
                        {item.label}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="md:col-span-2 flex justify-end">
                <div className="w-28">
                  <PrimaryButton type={"submit"}>Save</PrimaryButton>
                </div>
              </div>
            </form>
          )}

          {activeTab === activeTabs.changePassword && (
            <form
              onSubmit={formik.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <div className="flex flex-col">
                <InputField
                  name="currentPassword"
                  label="Current Password"
                  type="password"
                  value={formik.values.currentPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.currentPassword &&
                formik.errors.currentPassword ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.currentPassword}
                  </div>
                ) : null}
              </div>
              <div></div>

              <div className="flex flex-col">
                <InputField
                  name="newPassword"
                  label="New Password"
                  type="password"
                  value={formik.values.newPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.newPassword && formik.errors.newPassword ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.newPassword}
                  </div>
                ) : null}
              </div>
              <div className="flex flex-col">
                <InputField
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.confirmPassword &&
                formik.errors.confirmPassword ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.confirmPassword}
                  </div>
                ) : null}
              </div>

              <div className="md:col-span-2 flex justify-end">
                <div className="">
                  <button
                    className="bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-darkGreen"
                    type={"submit"}
                  >
                    {" "}
                    {loading ? (
                      <CircularProgressLoader />
                    ) : (
                      `${t("ChangePassword.changePasswordButton")}`
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

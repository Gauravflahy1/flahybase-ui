"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useState } from "react";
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
import { gender } from "@/utils/constants";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useTranslations } from "next-intl";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";

export default function AccountSettings() {
  const t = useTranslations("AdminAccountSettings");
  const loggedInUser = JSON.parse(getCookieInClient("user"));
  const [activeTab, setActiveTab] = useState("profile");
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

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col justify-start">
      <HeaderWithBackButton heading={" Account Setting"} />
      <div className="bg-white shadow-lg rounded-lg w-full">
        <div className="flex border-b mb-4 w-1/3">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 text-center p-2 ${
              activeTab === "profile" ? "border-green-500 border-b-2" : ""
            }`}
          >
            <span className="inline-flex items-center mt-2">
              <span className="mr-2">
                <Image
                  width={20}
                  height={20}
                  alt="profile-icon"
                  src={"/profile.svg"}
                />
              </span>{" "}
              Profile
            </span>
          </button>
          <button
            onClick={() => setActiveTab("change-password")}
            className={`flex-1 text-center p-2 ${
              activeTab === "change-password"
                ? "border-green-500 border-b-2"
                : ""
            }`}
          >
            <span className="inline-flex items-center mt-2">
              <span className="mr-2">
                <Image
                  width={20}
                  height={20}
                  alt="password-icon"
                  src={"/password.svg"}
                />
              </span>{" "}
              Change Password
            </span>
          </button>
        </div>

        <div className="p-4 flex-1">
          {activeTab === "profile" && (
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
              />
              <InputField
                label="Middle Name"
                name="middleName"
                type="text"
                value={formikProfile.values.middleName}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
              />
              <InputField
                label="Phone Number"
                name="phoneNumber"
                type="text"
                value={formikProfile.values.phoneNumber}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
              />
              <InputField
                name="customerId"
                label="Customer Id"
                type="text"
                value={formikProfile.values.customerId}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
              />
              <InputField
                label="Date of birth"
                name="dob"
                type="date"
                value={formikProfile.values.dob}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
              />
              <div>
                <label
                  htmlFor="gender"
                  className="block text-sm text-13 font-semibold text-lightBlack"
                >
                  Gender
                </label>
                <select
                  id="gender"
                  name="gender"
                  value={formikProfile.values.gender}
                  onChange={formikProfile.handleChange}
                  onBlur={formikProfile.handleBlur}
                  className="h-[42px] border text-lightBlack  border-lightGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1 bg-white"
                >
                  {gender.map((item) => {
                    return (
                      <option
                        className="display-style"
                        key={item}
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

          {activeTab === "change-password" && (
            <form
              onSubmit={formik.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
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
              <div className="md:col-span-2 flex justify-end">
                <div className="">
                  <button
                    className="bg-primary px-5 py-2 text-sm whitespace-nowrap w-full font-semibold text-white rounded-md hover:bg-darkGreen"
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

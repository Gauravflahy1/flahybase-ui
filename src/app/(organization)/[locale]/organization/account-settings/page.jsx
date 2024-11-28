"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useState } from "react";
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

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState(activeTabs.profile);
  const [loading, setLoading] = useState(false);
  const loggedInUser = JSON.parse(getCookieInClient("user"));

  // user profile Validation
  const profileValidationSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    phoneNumber: Yup.string()
      .matches(/^\d+$/, "Phone number must be numeric")
      .min(10, "Phone number must be at least 10 digits")
      .required("Phone number is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    location: Yup.string().required("Location is required"),
  });

  //reset password validation
  const passwordValidationSchema = Yup.object().shape({
    currentPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string()
      .min(8, "Password must be at least 8 characters")
      .required("New password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword")], "Passwords must match")
      .required("Confirm password is required"),
  });

  // Formik instances
  const profileFormik = useFormik({
    initialValues: {
      first_name: "",
      contact: "",
      email: "",
      location: "",
    },
    // validationSchema: profileValidationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      const payload = getValidPayload(values);

      try {
        // request for updated user profile
        const response = await updateUserProfileRequest(
          payload,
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
      } catch (error) {
        // Handle error response
      } finally {
        setLoading(false);
      }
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
      try {
        const payload = {
          current_password: values.current_password,
          new_password: values.new_password,
          confirm_password: values.confirm_password,
        };

        const response = await changePasswordRequest(
          payload.current_password,
          payload.new_password,
          payload.confirm_password
        );

        if (response) {
          // Show success message or redirect to dashboard
          if (response.errors) {
            toast.error(response.errors[0].message);
            return;
          }
          toast.success(response.message);
        }
      } catch (error) {
        console.error("Error changing password:", error);
      }
    },
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col justify-start">
      <div className="bg-white shadow-lg rounded-lg w-full">
        <div className="flex items-center mb-6 p-4">
          <button className="text-gray-500 hover:text-gray-700 mr-4 text-xl">
            &#8592;
          </button>
          <h2 className="text-2xl font-semibold">Account Settings</h2>
        </div>
        <div className="flex border-b mb-4 w-1/3">
          <button
            onClick={() => setActiveTab(activeTabs.profile)}
            className={`flex-1 text-center p-2 ${
              activeTab === activeTabs.profile
                ? "border-green-500 border-b-2"
                : ""
            }`}
          >
            <span
              className={`inline-flex items-center ${
                activeTab === activeTabs.profile
                  ? "text-btnPrimaryBg"
                  : "text-lightBlack"
              }`}
            >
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
            onClick={() => setActiveTab(activeTabs.changePassword)}
            className={`flex-1 text-center p-2 ${
              activeTab === activeTabs.changePassword
                ? "border-green-500 border-b-2"
                : ""
            }`}
          >
            <span
              className={`inline-flex items-center ${
                activeTab === activeTabs.changePassword
                  ? "text-btnPrimaryBg"
                  : "text-lightBlack"
              }`}
            >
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
          {activeTab === activeTabs.profile && (
            <form
              onSubmit={profileFormik.handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <InputField
                name="first_name"
                label="Name"
                type="text"
                placeholder="Name"
                value={profileFormik.values.first_name}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
              />
              <InputField
                name="contact"
                type="text"
                label="Phone Number"
                placeholder="Phone Number"
                value={profileFormik.values.contact}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
              />
              <InputField
                name="email"
                type="email"
                label="Email"
                placeholder="Email"
                value={profileFormik.values.email}
                onChange={profileFormik.handleChange}
                onBlur={profileFormik.handleBlur}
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
                <div className="">
                  <PrimaryButton type="submit">
                    {loading ? <CircularProgressLoader /> : "Save"}
                  </PrimaryButton>
                </div>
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
                label="Current Password"
                placeholder="Current Password"
                value={passwordFormik.values.current_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.errors.current_password}
                touched={passwordFormik.touched.current_password}
              />
              <InputField
                name="new_password"
                type="password"
                label="New Password"
                placeholder="New Password"
                value={passwordFormik.values.new_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.errors.new_password}
                touched={passwordFormik.touched.new_password}
              />
              <InputField
                name="confirm_password"
                type="password"
                label="Confirm Password"
                placeholder="Confirm Password"
                value={passwordFormik.values.confirm_password}
                onChange={passwordFormik.handleChange}
                onBlur={passwordFormik.handleBlur}
                error={passwordFormik.errors.confirm_password}
                touched={passwordFormik.touched.confirm_password}
              />
              <div className="md:col-span-2 flex justify-end">
                <div className="w-40">
                  <PrimaryButton type="submit">
                    {loading ? <CircularProgressLoader /> : "Change password"}
                  </PrimaryButton>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

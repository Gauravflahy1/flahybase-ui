"use client";
import { useState } from "react";
import InputField from "@/ui/form/InputField";
import { useFormik } from "formik";
import { changePasswordRequest } from "@/actions/userLogin/login";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useTranslations } from "next-intl";
import { passwordValidationSchema } from "@/utils/validationSchemas/account-settings-schema";
import { useDeviceType } from "@/hooks/useDeviceType";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import Image from "next/image";
import { handleLogout } from "@/utils/functions/helperFunctions";

export default function ChangePassword() {
  const t = useTranslations("AdminAccountSettings");
  const [isSmallDevice] = useDeviceType();
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmNewPasswordVisible, setConfirmNewPasswordVisible] =
    useState(false);
  const [loading, setLoading] = useState(false);

  // Formik validation schema for change password form

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: passwordValidationSchema(t),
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
          setTimeout(() => {
            handleLogout();
          }, 1000);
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

  const togglePasswordVisibility = () => {
    setNewPasswordVisible((prevState) => !prevState);
  };

  const toggleConfirmPasswordVisibility = () => {
    setConfirmNewPasswordVisible((prevState) => !prevState);
  };

  return (
    <div>
      <form
        onSubmit={formik.handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <InputField
          name="currentPassword"
          label={t("ChangePassword.currentPasswordPlaceholder")}
          placeholder={t("ChangePassword.currentPasswordPlaceholder")}
          type="password"
          value={formik.values.currentPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.currentPassword}
          touched={formik.touched.currentPassword}
        />

        {!isSmallDevice && <div></div>}

        <InputField
          name="newPassword"
          type={newPasswordVisible ? "text" : "password"}
          label={t("ChangePassword.newPasswordPlaceholder")}
          placeholder={t("ChangePassword.newPasswordPlaceholder")}
          value={formik.values.newPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.newPassword}
          touched={formik.touched.newPassword}
          renderProps={() => (
            <PasswordVisibilityToggle
              onClick={togglePasswordVisibility}
              isVisible={newPasswordVisible}
            />
          )}
        />
        <InputField
          name="confirmPassword"
          type={confirmNewPasswordVisible ? "text" : "password"}
          label={t("ChangePassword.confirmPasswordPlaceholder")}
          placeholder={t("ChangePassword.confirmPasswordPlaceholder")}
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.confirmPassword}
          touched={formik.touched.confirmPassword}
          renderProps={() => (
            <PasswordVisibilityToggle
              onClick={toggleConfirmPasswordVisibility}
              isVisible={confirmNewPasswordVisible}
            />
          )}
        />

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
    </div>
  );
}

const PasswordVisibilityToggle = ({ onClick, isVisible }) => (
  <span onClick={onClick} className="p-3 cursor-pointer border-textGray">
    <Image
      src={isVisible ? eyeOpenIcon : eyeClosedIcon}
      alt="Toggle Password Visibility"
      width={18}
      height={18}
    />
  </span>
);

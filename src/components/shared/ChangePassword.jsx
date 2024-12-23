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
import { handleLogout } from "@/utils/functions/helperFunctions";
import { PasswordVisibilityToggle } from "./components/PasswordEye";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { localstorageKeys, userTypes } from "@/utils/constants";
import { setPasswordApiRequest } from "@/actions/userLogin/setPassword";

export default function ChangePassword({ userData }) {
  const t = useTranslations("AdminAccountSettings");
  const [isSmallDevice] = useDeviceType();
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmNewPasswordVisible, setConfirmNewPasswordVisible] =
    useState(false);
  const userType =
    getCookieInClient(localstorageKeys.userType)

  const [loading, setLoading] = useState(false);

  // check the user type and then checking that the password needs to set or changed
  const setPassword = userType != userTypes.user
    ? true
    : (userData != undefined && userData?.password_created ? true : false);

  // Formik validation schema for change password form

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: passwordValidationSchema(t, setPassword),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = setPassword ? await changePasswordRequest(
          values.currentPassword,
          values.newPassword,
          values.confirmPassword
        ) :
          await setPasswordApiRequest(
            {
              newPassword: values.newPassword,
              confirmPassword: values.confirmPassword,
            }
          )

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
        {setPassword && <>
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
        </>
        }
        {userData == undefined && userData?.password_created && userType != userTypes.user && (
          <>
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
          </>
        )}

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

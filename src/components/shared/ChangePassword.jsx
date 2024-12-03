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

export default function ChangePassword() {
  const t = useTranslations("AdminAccountSettings");
  const [isSmallDevice] = useDeviceType();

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

  return (
    <div>
      <form
        onSubmit={formik.handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <InputField
          name="currentPassword"
          label="Current Password"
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
          label="New Password"
          type="password"
          value={formik.values.newPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.newPassword}
          touched={formik.touched.newPassword}
        />
        <InputField
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.errors.confirmPassword}
          touched={formik.touched.confirmPassword}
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

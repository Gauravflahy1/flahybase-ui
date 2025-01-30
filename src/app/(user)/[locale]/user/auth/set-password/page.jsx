"use client";
import Image from "next/image";
import React, { useState } from "react";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { useFormik } from "formik";
import * as Yup from "yup";
import { setPasswordApiRequest } from "@/actions/userLogin/setPassword";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { patientRoutes } from "@/utils/routes";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useTranslations } from "next-intl";
import { localstorageKeys, userTypes } from "@/utils/constants";
import { setCookieInClient } from "@/utils/functions/getCookieInClient";

export default function SetPassword() {
  const t = useTranslations("patientModule.setPassword");
  const passwordT = useTranslations("AdminLogin.validations");
  const errorT = useTranslations("responses.error");
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [cnfrmPasswordVisible, setCnfrmPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
      .min(6, passwordT("password.minLength"))
      .required(t("newPasswordRequired")),
      confirmPassword: Yup.string()
        .required(t("confirmPasswordRequired"))
        .oneOf([Yup.ref("newPassword"), null], t("passwordMismatch")),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await setPasswordApiRequest({
          newPassword: values.newPassword,
          confirmPassword: values.confirmPassword,
        });
        if (response) {
          if (response.errors) {
            toast.error(response.errors[0].message);
            return;
          }
          toast.success(response.message);
          router.push(patientRoutes.login);
        }
      } catch (error) {
        toast.error(errorT('catchError'))
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <>
      <h2 className="text-2xl font-semibold mb-3 display-style">
        {t("title")}
      </h2>
      <p className="text-sm text-textGray mb-6 ">
        {t("description")}
      </p>
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <div className="text-left">
          <label
            htmlFor="newPassword"
            className="block text-sm text-13 font-semibold text-lightBlack font-montserrat"
          >
            {t("newPasswordLabel")}
          </label>
          <div className="flex items-center border border-textGray rounded-md mt-1 overflow-hidden">
            <input
              type={passwordVisible ? "text" : "password"}
              name="newPassword"
              placeholder={t("newPasswordPlaceholder")}
              className="px-4 py-[10px] w-full text-sm text-lightBlack font-medium focus:outline-none"
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <span
              onClick={() => setPasswordVisible(!passwordVisible)}
              className="p-3 cursor-pointer border-l border-textGray"
            >
              <Image
                src={passwordVisible ? eyeOpenIcon : eyeClosedIcon}
                alt="Toggle Password Visibility"
                width={18}
                height={18}
              />
            </span>
          </div>
          {formik.touched.newPassword && formik.errors.newPassword ? (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.newPassword}
            </div>
          ) : null}
        </div>

        <div className="text-left pb-4">
          <label
            htmlFor="confirmPassword"
            className="block text-sm text-13 font-semibold text-lightBlack"
          >
            {t("confirmPasswordLabel")}
          </label>
          <div className="flex items-center border border-textGray rounded-md mt-1 overflow-hidden">
            <input
              type={cnfrmPasswordVisible ? "text" : "password"}
              name="confirmPassword"
              placeholder={t("confirmPasswordPlaceholder")}
              className="px-4 py-[10px] w-full text-sm text-lightBlack font-medium focus:outline-none"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <span
              onClick={() => setCnfrmPasswordVisible(!cnfrmPasswordVisible)}
              className="p-3 cursor-pointer border-l border-textGray"
            >
              <Image
                src={cnfrmPasswordVisible ? eyeOpenIcon : eyeClosedIcon}
                alt="Toggle Password Visibility"
                width={18}
                height={18}
              />
            </span>
          </div>
          {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.confirmPassword}
            </div>
          ) : null}
        </div>

        <div className="flex justify-between items-center gap-4 mt-2 flex-wrap sm:flex-nowrap">
          <PrimaryButton
            type="submit"
            className="w-full sm:min-w-[172px] bg-green-600 text-white py-2 rounded-lg"
          >
            {loading ? <CircularProgressLoader /> : t("saveButton")}
          </PrimaryButton>

          <button
            onClick={(e) => {
              e.preventDefault();
              setCookieInClient(localstorageKeys.userType, userTypes.user);
              router.push(patientRoutes.dashboard);
            }}
            className="w-full sm:min-w-[172px] h-[45.8px] bg-white whitespace-nowrap border border-primary text-primary text-base rounded-lg px-7 py-2 hover:text-white hover:bg-primary"
          >
            {t("skipButton")}
          </button>
        </div>
      </form>
    </>
  );
}


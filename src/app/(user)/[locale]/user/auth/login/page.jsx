"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import "../auth.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { login } from "@/actions/userLogin/login";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { localstorageKeys, loginType, userTypes } from "@/utils/constants";
import { toast } from "react-toastify";
import { verifyNumber } from "@/actions/userLogin/verifyNumber";
import LoginPage from "../register/page";
import { patientRoutes } from "@/utils/routes";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useTranslations } from "next-intl";

export default function PatientDashboardLogin() {
  // hooks
  const router = useRouter();
  const t = useTranslations();

  // localstorage data
  const loggedInUser = JSON.parse(
    getCookieInClient(localstorageKeys.user) || null
  );
  const isloggedIn = getCookieInClient(localstorageKeys.token);
  const userId = getCookieInClient(localstorageKeys.loginUserId) || null;

  // local state
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [reportLogin, setReportLogin] = useState(isloggedIn ? true : false);
  const [loading, setLoading] = useState(false);

  // functions
  const formik = useFormik({
    initialValues: {
      password: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
      .test(
        "no-trimmed-spaces",
        t("AdminLogin.validations.password.incorrectpassword"),
        (value) => value === value?.trim()
      )
      .min(6, t("AdminLogin.validations.password.incorrectpassword"))
      .required(t("AdminLogin.validations.password.required")),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await login(
          loggedInUser?.contact || userId,
          values.password,
          loginType.password
        );
        if (response) {
          // Show success message or redirect to dashboard
          if (response?.errors) {
            toast.error(response?.errors[0].message);
            return;
          }
          if (response?.token && response?.user) {
            setCookieInClient(localstorageKeys.token, response.token);
            setCookieInClient(
              localstorageKeys.user,
              JSON.stringify(response.user)
            );
            setCookieInClient(localstorageKeys.userType, userTypes.user);
            if (response?.message) {
              toast.success(response.message);
            }
            router.replace(patientRoutes.dashboard);
          }
        }
        // Reset form
      } catch (error) {
        console.log({ error });

        // Handle error response
      } finally {
        setLoading(false);
      }
    },
  });

  const handleLoginWithOtp = async (e) => {
    e.preventDefault();
    // Implement login with OTP logic here
    try {
      const sendOtpRequestResponse = await verifyNumber(
        loggedInUser?.contact || userId
      );
      if (sendOtpRequestResponse) {
        console.log('sendOtpRequestResponse', sendOtpRequestResponse)
        // Show success message or redirect to verify otp screen
        if (sendOtpRequestResponse?.errors) {
          toast.error(sendOtpRequestResponse?.errors[0].message);
          return;
        }
        if (sendOtpRequestResponse?.message) {
          toast.success(`${sendOtpRequestResponse?.message} otp-{${sendOtpRequestResponse?.otp}}`);
        }
        router.push(patientRoutes.verifyOtp);
      }
    } catch (e) {
      console.log({ e });
    }
  };

  return (
    <div>
      {reportLogin ? (
        <div>
          <p className="text-sm text-textGray mb-6 ">
            {t("patientModule.enterPassword")}
          </p>
          <form className="text-left" onSubmit={formik.handleSubmit}>
            <label className="text-13 font-semibold text-lightBlack">
              {t("AdminLogin.passwordLabel")}
            </label>
            <div className="flex items-center border border-textGray rounded-md mt-1 mb-2 overflow-hidden">
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder={t("AdminLogin.passwordLabel")}
                name="password"
                className="px-4 py-[10px] w-full text-sm text-lightBlack font-medium focus:outline-none"
                value={formik.values.password}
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
            {formik.touched.password && formik.errors.password ? (
              <div className="text-red-500 text-xs mb-5">
                {formik.errors.password}
              </div>
            ) : null}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition"
            >
              {loading ? (
                <CircularProgressLoader />
              ) : (
                t("AdminLogin.loginButtonText")
              )}
            </button>
            <div className="flex items-center justify-between my-5">
              <hr className="w-1/3 border-gray-300" />
              <span className="text-gray-500 text-sm">
                {t("patientModule.or")}
              </span>
              <hr className="w-1/3 border-gray-300" />
            </div>
            <button
              disabled={!loggedInUser?.contact}
              onClick={(e) => handleLoginWithOtp(e)}
              className={`w-full cursor-pointer border border-lightBlack text-lightBlack py-2 rounded-md font-semibold hover:bg-lightBlack hover:text-white transition${
                !loggedInUser?.contact ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {t("patientModule.loginWithOtp")}
            </button>
          </form>
        </div>
      ) : (
        <LoginPage setReportLogin={setReportLogin} />
      )}
    </div>
  );
}

"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { useState } from "react";
import { login } from "@/actions/userLogin/login";
import { localstorageKeys, loginType } from "@/utils/constants";
import { useRouter } from "next/navigation";
import { verifyNumber } from "@/actions/userLogin/verifyNumber";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { patientRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import { isValidNumber, otpRegex } from "@/utils/regex";
import InputField from "@/ui/form/InputField";

const applicationEnvironment = process.env.NEXT_PUBLIC_APP_ENVIRONMENT || 'development';

export default function OTPVerification() {
  const t = useTranslations();
  const loggedInUser = JSON.parse(getCookieInClient(localstorageKeys.user));
  const userId = getCookieInClient(localstorageKeys.loginUserId) || null;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      otp: "",
    },
    validationSchema: Yup.object({
      otp: Yup.string()
        .required(`${t("patientModule.requiredOtp")}`)
        .matches(otpRegex, `${t("patientModule.validOtp")}`),
    }),
    onSubmit: async (values) => {
      setLoading(true);

      try {
        const response = await login(
          loggedInUser?.contact || userId,
          values.otp,
          loginType.otp
        );

        const isNewUser = getCookieInClient("is_new_user") ?? false

        if (response?.errors) {
          toast.error(response.errors[0].message);
          return;
        }
        if (response.show_password) {
          // handle new user setpassword
          if (isNewUser) {
            setCookieInClient(localstorageKeys.loginUserId, loggedInUser?.contact || userId);
            if (response?.token) {
              setCookieInClient(localstorageKeys.token, response.token);
              setCookieInClient("user", JSON.stringify(response.user));
              setCookieInClient("user_type", "user");
            }
            router.push(`${patientRoutes.setPassword}`);
          } else {
            // handle old user login
            setCookieInClient("auth_token", response.token);
            setCookieInClient("user", JSON.stringify(response.user));
            setCookieInClient("user_type", "user");
            if (response?.message) {
              toast.success(response.message);
            }
            router.replace(patientRoutes.allProducts);
          }
        }
        // Handle success response
        else if (response?.token && response?.user) {
          setCookieInClient("auth_token", response.token);
          setCookieInClient("user", JSON.stringify(response.user));
          setCookieInClient("user_type", "user");
          if (response?.message) {
            toast.success(response.message);
          }
          router.replace(patientRoutes.allProducts);
        }
      } catch (error) {
        // Handle error response
        console.log({ error });
      } finally {
        setLoading(false);
      }
    },
  });

  const handleResenOtp = async (e) => {
    e.preventDefault();
    try {
      const reSendOtpRequest = await verifyNumber(
        loggedInUser?.contact || userId
      ).then((res) => {
        if (res.errors) {
          toast.error(res.errors[0].message);
          return;
        }
        toast.success(`${res?.message}${applicationEnvironment != 'production' ? `: ${res.otp}` : ''}`);
      });
    } catch (err) {
      console.log({ err });
    }
  };

  return (
    <>
      <p className="text-sm text-textGray mb-6 ">
        {t("patientModule.enterVerificationCode")}
      </p>
      {error && <p className="text-sm text-red-500 mb-4 ">{error}</p>}
      <form onSubmit={formik.handleSubmit}>
        <div className="text-left">
          <label className="text-13 font-semibold text-lightBlack">OTP</label>
          <InputField
            type="text"
            name="otp"
            maxLength={6}
            onInput={(e) => {
              e.target.value = e.target.value
                .replace(isValidNumber, "")
                .slice(0, 6);
            }}
            placeholder={t("patientModule.enterOtp")}
            className="border border-textGray rounded-md px-4 py-[10px] w-full focus:outline-none text-sm text-lightBlack font-medium mt-1"
            value={formik.values.otp}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.otp && formik.errors.otp ? (
            <div className="text-red-500 text-xs mt-1">{formik.errors.otp}</div>
          ) : null}
        </div>
        <p
          onClick={(e) => handleResenOtp(e)}
          className="text-right text-sm text-blue-600 cursor-pointer py-4"
        >
          {t("patientModule.resendOtp")}
        </p>
        <div className="flex justify-between items-center">
          <PrimaryButton
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg"
            disabled={loading}
          >
            {loading ? (
              <>
                <CircularProgressLoader />
              </>
            ) : (
              t("AdminLogin.loginButtonText")
            )}
          </PrimaryButton>
        </div>
      </form>
    </>
  );
}

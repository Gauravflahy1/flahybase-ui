"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useState } from "react";
import { login } from "@/actions/userLogin/login";
import { loginType } from "@/utils/constants";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyNumber } from "@/actions/userLogin/verifyNumber";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { patientRoutes } from "@/utils/routes";

export default function OTPVerification() {
  const loggedInUser = JSON.parse(getCookieInClient("user"));
  const userId = getCookieInClient("login_user_id") || null;
  const currentYear = new Date().getFullYear();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const searchParams = useSearchParams();
  const username = searchParams.get("username");
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      otp: "",
    },
    validationSchema: Yup.object({
      otp: Yup.string()
        .required("OTP is required")
        .matches(/^[0-9]{6}$/, "OTP must be a 6-digit number"),
    }),
    onSubmit: async (values) => {
      setLoading(true);

      try {
        const response = await login(
          loggedInUser?.contact || userId,
          values.otp,
          loginType.otp
        );
        if (response?.errors) {
          toast.error(response.errors[0].message);
          return;
        }
        // Handle success response
        if (response?.token && response?.user) {
          setCookieInClient("auth_token", response.token);
          setCookieInClient("user", JSON.stringify(response.user));
          setCookieInClient("user_type", "user");
          if (response?.message) {
            toast.success(response.message);
          }
          router.replace(patientRoutes.dashboard);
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
        console.log({ res });

        if (res?.otp) {
          toast.success(`${res?.message} : ${res?.otp}`);
        }
        if (res.errors) {
          toast.error(res.errors[0].message);
          return;
        }
      });
    } catch (err) {
      console.log({ err });
    }
  };

  return (
    <>
      <p className="text-sm text-textGray mb-6 ">
        Please enter the verification code sent to your Phone Number
      </p>
      {error && <p className="text-sm text-red-500 mb-4 ">{error}</p>}
      <form onSubmit={formik.handleSubmit}>
        <div className="text-left">
          <label className="text-13 font-semibold text-lightBlack">OTP</label>
          <input
            type="text"
            name="otp"
            placeholder="Enter OTP"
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
          Resend OTP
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
              "Login"
            )}
          </PrimaryButton>
        </div>
      </form>
    </>
  );
}

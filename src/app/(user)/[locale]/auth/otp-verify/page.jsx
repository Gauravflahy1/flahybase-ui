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
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

export default function OTPVerification() {
  const loggedInUser = JSON.parse(getCookieInClient("user"));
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
        const response = await login(username, values.otp, loginType.otp);
        // Handle success response
        toast.success("OTP Verified Successfully!");
        window.location.href = "/user/dashboard";
        // router.replace("en/user/dashboard");
      } catch (error) {
        // Handle error response
        console.log({ error });
        alert("Verification Failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  const handleResenOtp = async (e) => {
    e.preventDefault();
    console.log({ loggedInUser });

    try {
      const reSendOtpRequest = await verifyNumber(loggedInUser?.contact).then(
        (res) => {
          console.log({ res });

          if (res.errors) {
            setError(res.errors[0].message);
            return;
          }

          setOtpSentStatus(res.message);
          setFormData({
            ...formData,
            otp: res.otp,
          });
          setOtp(res.otp);
        }
      );
    } catch (err) {
      console.log({ err });
    }
  };

  return (
    <div className='flex min-h-screen h-auto items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[441px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <div className="text-center mb-6">
          <Image
            width={345}
            height={47}
            src="/images/flahybase-logo.svg"
            alt="Logo"
          />
        </div>
        <h2 className="text-2xl font-semibold display-style">Welcome to</h2>
        <h2 className="text-2xl font-semibold mb-3 display-style">
          the Patient Dashboard
        </h2>
        <p className="text-sm text-gray-500 mb-6 ">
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
              className="h-[42px] border border-textGray rounded-md px-4 py-2 w-full focus:outline-none text-sm mt-1"
              value={formik.values.otp}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.otp && formik.errors.otp ? (
              <div className="text-red-500 text-xs mt-1">
                {formik.errors.otp}
              </div>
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
                  <CircularProgressLoader /> verifying...
                </>
              ) : (
                "Login"
              )}
            </PrimaryButton>
          </div>
        </form>
      </div>

      {/* <footer className='absolute bottom-4 w-full text-center text-white text-sm'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer> */}
    </div>
  );
}

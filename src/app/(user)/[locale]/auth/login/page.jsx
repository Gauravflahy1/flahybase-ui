"use client";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import "../auth.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import { login } from "@/actions/userLogin/login";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { loginType } from "@/utils/constants";
import { toast } from "react-toastify";
import { verifyNumber } from "@/actions/userLogin/verifyNumber";

export default function PatientDashboardLogin() {
  const loggedInUser = JSON.parse(getCookieInClient("user"));
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loadin, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const currentYear = new Date().getFullYear();
  const username = searchParams.get("username");

  const formik = useFormik({
    initialValues: {
      password: "",
    },
    validationSchema: Yup.object({
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response = await login(
          loggedInUser?.contact,
          values.password,
          loginType.password
        );

        if (response) {
          // Show success message or redirect to dashboard
          if (response?.errors) {
            toast.error(response?.errors[0].message);
            return;
          }
          toast.success(response.message);
          router.replace("/en/user/dashboard");
        }
        // Reset form
      } catch (error) {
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
      const sendOtpRequest = await verifyNumber(loggedInUser?.contact || "");
      router.push("/en/auth/otp-verify");
    } catch (e) {
      console.log({ e });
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
          Please enter your Password
        </p>

        <form className="text-left" onSubmit={formik.handleSubmit}>
          <label className="text-13 font-semibold text-lightBlack">
            Password
          </label>
          <div className="flex items-center border border-textGray rounded-md mt-1 mb-2">
            <input
              type={passwordVisible ? "text" : "password"}
              placeholder="Password"
              name="password"
              className="px-4 py-2 w-full rounded-l-lg focus:outline-none h-[42px]"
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
            Login
          </button>
          <div className="flex items-center justify-between my-5">
            <hr className="w-1/3 border-gray-300" />
            <span className="text-gray-500 text-sm">OR</span>
            <hr className="w-1/3 border-gray-300" />
          </div>
          <button
            disabled={!loggedInUser?.contact}
            onClick={(e) => handleLoginWithOtp(e)}
            className="w-full border border-lightBlack text-lightBlack py-2 rounded-md font-semibold hover:bg-lightBlack hover:text-white transition"
          >
            Login with OTP
          </button>
        </form>
      </div>

      {/* <footer className='absolute bottom-4 w-full text-center text-white text-sm'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer> */}
    </div>
  );
}

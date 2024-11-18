"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useState } from "react";
import { login } from "@/actions/userLogin/login";
import { login_type } from "@/utils/constants";
import { useSearchParams } from "next/navigation";

export default function OTPVerification() {
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const username = searchParams.get("username");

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
        const response = await login(username, values.otp, login_type.otp);
        // Handle success response
        alert("OTP Verified Successfully!");
      } catch (error) {
        // Handle error response
        alert("Verification Failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/bg_img.png")] bg-cover bg-center bg-no-repeat'>
      <div className='w-full max-w-md rounded-lg shadow-lg p-6 bg-white/90 backdrop-blur-md'>
        <div className='text-center mb-6'>
          <Image
            width={50}
            height={50}
            src='/flahybaseIcon.png'
            alt='Logo'
            className='mx-auto w-20'
          />
          <h2 className='text-2xl font-bold'>
            Welcome to the Patient Dashboard
          </h2>
          <p className='text-gray-600'>
            Please enter the verification code sent to your Phone Number
          </p>
        </div>
        <form
          onSubmit={formik.handleSubmit}
          className='space-y-4'>
          <div>
            <input
              type='text'
              name='otp'
              placeholder='Enter OTP'
              className='border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-500'
              value={formik.values.otp}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.otp && formik.errors.otp ? (
              <div className='text-red-500 text-sm mt-1'>
                {formik.errors.otp}
              </div>
            ) : null}
          </div>
          <div className='flex justify-between items-center'>
            <PrimaryButton
              type='submit'
              className='w-full bg-green-600 text-white py-2 rounded-lg'
              disabled={loading}>
              {loading ? "Verifying..." : "Login"}
            </PrimaryButton>
          </div>
          <p className='text-right text-sm text-blue-600 cursor-pointer'>
            Resend OTP
          </p>
        </form>
      </div>
    </div>
  );
}

"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import * as Yup from "yup";
import { checkLoginType } from "@/actions/userLogin/checkLoginType";
import "../auth.css";
import { setCookieInClient } from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import { useState } from "react";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

const validationSchema = Yup.object({
  reportIdOrPhone: Yup.string().required(
    "Report ID or Phone Number is required"
  ),
});

export default function LoginPage() {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const formik = useFormik({
    initialValues: {
      reportIdOrPhone: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const { reportIdOrPhone } = values;
        const data = await checkLoginType(reportIdOrPhone);
        if (data?.errors) {
          toast.error(data.errors[0]?.message);
          return;
        }
        if (data?.token && data?.user) {
          // localStorage.setItem("token", data?.token);
          setCookieInClient("auth_token", data?.token);
          setCookieInClient("user", JSON.stringify(data?.user));
        }
        const urlToRedirect = `en/auth/${
          data?.isMissingFields ? "set-details" : "login"
        }?username=${reportIdOrPhone}`;
        //  const urlToRedirect = `/auth/${
        //   data.loginType === loginType.password ? "login" : "otp-verify"
        router.push(urlToRedirect);
      } catch (err) {
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[441px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <div className="flex flex-col items-center mb-6">
          <Image
            src="/images/flahybase-logo.svg"
            alt="Logo"
            width={345}
            height={47}
            className="mb-2"
          />
        </div>

        <h2 className="text-2xl font-semibold display-style">Welcome to</h2>
        <h2 className="text-2xl font-semibold mb-3 display-style">
          the Patient Dashboard
        </h2>
        <p className="text-sm text-gray-500 mb-6 ">
          Please enter your login details to access the patient panel.
        </p>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div className="text-left mb-3">
            <label className="text-13 font-semibold text-lightBlack">
              Report Id/Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter Report ID / Phone Number"
              className="border border-textGray rounded-md px-4 py-2 w-full mt-1 focus:outline-none"
              {...formik.getFieldProps("reportIdOrPhone")}
            />
            {formik.touched.reportIdOrPhone &&
              formik.errors.reportIdOrPhone && (
                <div className="text-red-500 text-xs mt-1 text-left">
                  {formik.errors.reportIdOrPhone}
                </div>
              )}
          </div>

          <PrimaryButton
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg"
          >
            {isLoading ? <CircularProgressLoader /> : "Continue"}
          </PrimaryButton>
        </form>
      </div>

      {/* <footer className='absolute bottom-4 w-full text-center text-white text-sm'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer> */}
    </div>
  );
}

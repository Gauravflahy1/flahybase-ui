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
import { patientRoutes } from "@/utils/routes";
import { loginType } from "@/utils/constants";

const validationSchema = Yup.object({
  reportIdOrPhone: Yup.string().required(
    "Report ID or Phone Number is required"
  ),
});

export default function LoginPage({ setReportLogin }) {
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
        if (data?.loginType) {
          if (data.loginType == loginType.otp) {
            setCookieInClient("login_user_id", reportIdOrPhone);
            router.push(patientRoutes.verifyOtp);
            return;
          }
          setReportLogin(true);
          return;
        }

        if (data?.errors) {
          toast.error(data.errors[0]?.message);
          return;
        }
        if (data?.token && data?.user) {
          setCookieInClient("auth_token", data?.token);
          setCookieInClient("user", JSON.stringify(data?.user));
          setReportLogin(true);
        }
        if (data?.isMissingFields) {
          const urlToRedirect = `${
            data?.isMissingFields
              ? patientRoutes.setDetails
              : patientRoutes.login
          }`;
          router.push(urlToRedirect);
        }
      } catch (err) {
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div>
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
          {formik.touched.reportIdOrPhone && formik.errors.reportIdOrPhone && (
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
  );
}

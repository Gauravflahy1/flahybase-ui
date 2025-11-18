"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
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
import { localstorageKeys, loginType } from "@/utils/constants";
import { useTranslations } from "next-intl";

export default function LoginPage({ setReportLogin }) {
  //hooks
  const t = useTranslations();
  const router = useRouter();

  // local states
  const [isLoading, setIsLoading] = useState(false);

  const validationSchema = Yup.object({
    reportIdOrPhone: Yup.string().required("Email or Phone number is required"),
  });

  // function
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
        setCookieInClient(localstorageKeys.loginUserId, reportIdOrPhone);
        if (data?.errors) {
          const errorMessage = data.errors[0]?.message?.toLowerCase();

          if (errorMessage.includes("fr user not found") || errorMessage.includes("row not found") || errorMessage.includes("user not found")) {
            toast.error("User not found");
          } else {
            toast.error(data.errors[0]?.message || "Something went wrong");
          }
          return;
        }

        if (data?.user) {
          setCookieInClient(localstorageKeys.user, JSON.stringify(data?.user));
          // setReportLogin(true);
        }

        if (data?.loginType) {
          if (data.loginType == loginType.otp) {
            toast.success(`${t("patientModule.otpSent")}`);
            router.push(patientRoutes.verifyOtp);
            return;
          }
          setReportLogin(true);
          return;
        }

        if (data?.isMissingFields || !data?.isVerified) {
          const urlToRedirect = `${patientRoutes.setDetails}`;
          router.push(urlToRedirect);
          return;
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
      <p className="text-sm text-textGray mb-6 ">
        {/* {t("patientModule.enterLoginDetails")} */}
      </p>
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <div className="text-left mb-3">
          <label className="text-13 font-semibold text-lightBlack">
            Email / Phone Number
          </label>
          <input
            type="text"
            placeholder={"Email / Phone Number"}
            className="border border-textGray rounded-md px-4 py-[10px] w-full mt-1 focus:outline-none text-sm text-lightBlack font-medium"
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
          {isLoading ? <CircularProgressLoader /> : t("patientModule.continue")}
        </PrimaryButton>
      </form>
    </div>
  );
}

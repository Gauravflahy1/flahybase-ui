"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { login } from "@/actions/login";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { useRouter } from "next/navigation";
import { labRoutes, publicRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useAppContext } from "@/context";
import { localstorageKeys } from "@/utils/constants";
import FullScreenLoader from "@/components/shared/FullScreenLoader";
import { toLowerCase } from "@/utils";
import Link from "next/link";

export default function LoginPage() {
  const t = useTranslations("AdminLogin");
  const lab_t = useTranslations("LAB");
  const [passwordVisible, setPasswordVisible] = useState(false); // State for toggling password visibility
  const router = useRouter(); // Router instance for navigation
  const [isLoading, setIsLoading] = useState(false);
  const { setAuthData } = useAppContext();
  const responseTranslation = useTranslations("responses");
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    setImageLoaded(true);
  }, [imageLoaded]);

  // Form validation schema
  const validationSchema = Yup.object({
    email: Yup.string()
      .email(t("validations.email.invalid"))
      .required(t("validations.email.required")),
    password: Yup.string()
      .test(
        "no-trimmed-spaces",
        t("validations.password.incorrectpassword"),
        (value) => value === value?.trim()
      )
      .min(6, t("validations.password.incorrectpassword"))
      .required(t("validations.password.required")),
  });

  // Formik for form handling
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const { email, password } = values;
        const data = await login(toLowerCase(email), password, "lab");

        //toast error message
        if (data.errors) {
          toast.error(data.errors[0]?.message);
          return;
        }

        if (data.token) {
          setCookieInClient("auth_token", data.token);
          setCookieInClient("user_type", "organization");
          setCookieInClient("user", JSON.stringify(data.user));
          toast.success(
            data.message || `${responseTranslation("success.verifySuccesful")}`
          );
          router.replace(labRoutes.dashboard);
        } else {
          setAuthData({
            authSecret: data.authSecret,
            qrCodeDataUrl: data.qrCodeDataUrl,
            email: email,
          });
          router.replace(labRoutes.verify2fa);
        }
      } catch (err) {
        toast.error(err.message || "Something went wrong"); // Show error notification
      } finally {
        setIsLoading(false);
      }
    },
  });

  // Redirect if the user is already logged in
  useEffect(() => {
    if (!getCookieInClient(localstorageKeys.userType)) {
      router.replace(labRoutes.login);
    }
  }, [router]);

  // Prevent rendering if the user is logged in
  if (getCookieInClient(localstorageKeys.userType)) return null;

  //show loading until background image on auth pages not loaded
  if (!imageLoaded) {
    return <FullScreenLoader />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[url('/images/auth-bg.svg')] bg-cover bg-center bg-no-repeat py-3">
      {/* Login Card */}
      <div className="rounded-xl md:px-8 px-4 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        {/* Logo */}
        <Link href={publicRoutes.baseRoute} className="text-2xl w-[100%] flex gap-2 justify-center items-center mb-6">
          <Image
            src="/images/flahybaseIcon.svg"
            alt="Logo"
            width={50}
            height={40}
          />
          <p ><b>FLAHY</b>RECOVERY™</p>
        </Link>

        {/* Welcome Header */}
        <h2 className="text-3xl font-semibold mb-2">
          {lab_t("LOGIN.WELCOME")}
        </h2>
        <p className="text-sm text-textGray mb-6">
          {lab_t("LOGIN.LOGIN_TO_LAB_TEXT")}
        </p>

        {/* Login Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div className="text-left">
            <label className="text-13 font-semibold text-lightBlack">
              {t("emailLabel")}
            </label>
            <input
              name="email"
              type="email"
              placeholder={t("emailLabel")}
              className="border border-textGray rounded-md px-4 py-[10px] w-full mt-1 focus:outline-none text-sm text-lightBlack font-medium"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.email}
              </div>
            )}
          </div>

          {/* Password Field */}
          <div className="text-left">
            <label className="text-13 font-semibold text-lightBlack">
              {t("passwordLabel")}
            </label>
            <div className="flex items-center border border-textGray rounded-md mt-1 overflow-hidden">
              <input
                name="password"
                type={passwordVisible ? "text" : "password"}
                placeholder={t("passwordLabel")}
                className="px-4 py-[10px] w-full text-sm text-lightBlack font-medium rounded-l-lg focus:outline-none"
                {...formik.getFieldProps("password")}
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
            {formik.touched.password && formik.errors.password && (
              <div className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.password}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center gap-4 mt-2 flex-wrap sm:flex-nowrap">
            <PrimaryButton
              type="submit"
              disabled={isLoading || !formik.isValid}
              className="w-full sm:min-w-[172px] bg-green-600 text-white py-2 rounded-lg"
            >
              {isLoading ? (
                <CircularProgressLoader />
              ) : (
                `${t("loginButtonText")}`
              )}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}

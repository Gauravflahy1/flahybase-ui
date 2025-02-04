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
        <svg width="50" height="40" viewBox="0 0 50 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M25.9067 2.18893C25.4378 2.00658 24.9819 1.78516 24.4869 1.65491C24.2134 1.60281 23.9399 1.58979 23.7315 1.35534C25.1252 0.782239 26.584 0.417541 28.0688 0.196116C29.2931 0.0137671 30.5175 -0.025307 31.7549 0.0137678C34.1515 0.104943 36.4569 0.638964 38.6451 1.61584C42.253 3.21791 45.1315 5.69265 47.2155 9.04006C48.5831 11.2283 49.4558 13.6118 49.8075 16.1777C50.3936 20.476 49.6512 24.5267 47.4499 28.2779C45.7306 31.2085 43.3601 33.4749 40.4165 35.1551C38.619 36.171 36.7043 36.8874 34.6855 37.2912C32.5885 37.708 30.4914 37.7861 28.3684 37.5126C26.6361 37.2912 24.9558 36.8353 23.3538 36.158C23.3147 36.145 23.2886 36.132 23.2496 36.1189C23.1584 36.0799 23.1323 35.9887 23.1063 35.9106C22.963 35.4807 22.8588 35.0379 22.7676 34.595C22.7546 34.5039 22.7025 34.3866 22.8458 34.3345C23.484 34.5039 24.0832 34.8165 24.6953 35.0379C26.5709 35.7282 28.5116 36.119 30.5045 36.132C35.7535 36.1711 40.2081 34.3085 43.842 30.5182C46.1344 28.1216 47.5802 25.2561 48.1533 21.9869C48.9608 17.4412 48.1272 13.195 45.5613 9.33964C42.9824 5.47123 39.3745 3.03556 34.8548 1.95449C33.2918 1.57676 31.7158 1.44651 30.1137 1.52466C28.8633 1.57676 27.626 1.74609 26.4016 2.04566C26.2583 2.08474 26.1281 2.13683 25.9848 2.18893C25.9718 2.21498 25.9327 2.20196 25.9067 2.18893Z" fill="#70A263" />
                <path d="M25.9066 2.18893C25.9326 2.18893 25.9587 2.18893 25.9847 2.18893C26.2192 2.37128 26.5057 2.46246 26.7792 2.56666C26.9616 2.64481 26.9746 2.72296 26.9095 2.89229C26.5318 3.86916 26.0889 4.81998 25.6721 5.7708C24.8646 7.63337 24.2915 9.57409 23.8617 11.5539C23.51 13.2081 23.1974 14.8622 22.9108 16.5164C22.8457 16.855 22.8066 17.1937 22.7806 17.5454C22.9629 17.35 23.1323 17.1676 23.3146 16.9723C24.9427 15.1748 26.7141 13.5337 28.72 12.1661C30.4653 10.9808 32.3279 10.0039 34.2686 9.19636C34.4119 9.14426 34.477 9.15729 34.5551 9.28754C34.6984 9.54804 34.8547 9.79551 35.024 10.03C35.1152 10.1602 35.0761 10.2123 34.9459 10.2644C33.3959 11.0329 31.885 11.8925 30.4653 12.8955C28.9805 13.9374 27.5738 15.0576 26.2843 16.321C24.2264 18.3138 22.5461 20.5802 21.2306 23.12C21.2176 23.1461 21.1915 23.1852 21.1525 23.2633C21.1525 22.6772 21.1525 22.1432 21.1525 21.6222C21.1525 20.7756 21.1525 19.9289 21.1655 19.0823C21.1655 17.9622 21.3218 16.855 21.4781 15.7479C21.7386 13.9765 22.1163 12.2312 22.6113 10.5119C23.1974 8.50604 23.9268 6.5523 24.7864 4.65065C25.1121 3.92126 25.4637 3.20488 25.8024 2.48851C25.8675 2.42339 25.9457 2.31918 25.9066 2.18893Z" fill="#BB8785" />
                <path d="M16.6589 23.2373C16.4635 22.8726 16.2681 22.4948 16.0727 22.1432C14.7181 19.6945 12.9988 17.5193 10.9409 15.6177C8.64851 13.4946 6.10864 11.7102 3.30827 10.3165C3.15197 10.2384 3.12592 10.1732 3.23012 10.03C3.38642 9.79551 3.54272 9.54803 3.686 9.30056C3.75112 9.19636 3.80322 9.15728 3.93347 9.22241C6.51241 10.3426 8.94808 11.7232 11.0972 13.5467C12.4648 14.7189 13.7282 15.9954 14.9135 17.35C14.9786 17.4281 15.0568 17.4933 15.161 17.5584C15.0438 16.842 14.9265 16.1256 14.8093 15.4223C14.4576 13.4425 14.0799 11.4627 13.585 9.49593C13.1421 7.77664 12.4778 6.14852 11.7745 4.5204C11.54 3.97336 11.3316 3.41328 11.0972 2.86623C11.0321 2.70993 11.0711 2.64481 11.2144 2.59271C11.4489 2.50153 11.6703 2.39733 11.9047 2.28011C12.0089 2.22801 12.061 2.24103 12.1001 2.34523C12.7514 3.8431 13.4547 5.3019 14.0278 6.82582C14.9526 9.27451 15.682 11.7753 16.1379 14.3673C16.3723 15.6828 16.5547 16.9983 16.6458 18.3269C16.6979 18.9911 16.6589 19.6554 16.6719 20.3197C16.6849 21.2575 16.6849 22.1953 16.6979 23.1331C16.6979 23.1721 16.6979 23.2112 16.6979 23.2503C16.6849 23.2373 16.6719 23.2373 16.6589 23.2373Z" fill="#BB8785" />
                <path d="M22.8589 34.3345C22.7547 34.4387 22.8328 34.5559 22.8589 34.6732C22.9631 35.1681 23.0673 35.65 23.2496 36.132C23.3799 36.679 23.6013 37.213 23.8227 37.734C23.8878 37.8773 24.0181 37.9424 24.1483 38.0206C24.6302 38.3071 25.1512 38.4634 25.6853 38.6197C26.8705 38.9584 28.0819 39.1538 29.2932 39.3752C29.3323 39.3752 29.3583 39.3882 29.4104 39.4012C29.3713 39.4794 29.3062 39.4533 29.2541 39.4533C28.1079 39.4664 26.9487 39.4664 25.8025 39.4794C24.6563 39.4924 23.4971 39.4924 22.3509 39.5185C22.1685 39.5185 22.0904 39.4924 22.0643 39.271C21.9471 37.9424 21.7517 36.6139 21.5564 35.2853C21.4131 34.2694 21.2698 33.2404 21.1786 32.2245C20.9051 29.385 21.4782 26.767 23.0933 24.3835C23.9139 23.1591 24.8777 22.078 26.1021 21.2444C27.5218 20.2676 29.0848 19.6424 30.765 19.3037C32.6276 18.926 34.4901 18.8739 36.3527 19.3037C36.7956 19.4079 37.2124 19.5382 37.6292 19.7335C37.7464 19.7856 37.7855 19.8508 37.7985 19.981C37.8245 20.3327 37.8115 20.6844 37.8245 21.036C37.8245 21.1663 37.7985 21.2054 37.6552 21.1663C36.7695 20.9188 35.8708 20.7495 34.946 20.6583C34.0212 20.5671 33.1095 20.5671 32.1847 20.6583C30.8822 20.7886 29.6318 21.1142 28.4596 21.7003C25.7504 23.0419 23.979 25.178 23.0673 28.0565C22.5984 29.5413 22.4811 31.0522 22.5593 32.6022C22.5853 33.1232 22.6635 33.6442 22.7547 34.1522C22.7547 34.1913 22.7547 34.2954 22.8589 34.3345Z" fill="#BB8785" />
                <path d="M8.46622 39.4794C9.58637 39.1407 10.7065 38.8021 11.8267 38.4634C12.2695 38.3332 12.6863 38.1639 13.1292 38.0336C13.6111 37.8903 13.8455 37.5256 14.067 37.1349C14.588 36.2101 14.8745 35.1942 15.0048 34.1392C15.2653 32.1073 15.109 30.1014 14.5619 28.1216C14.0409 26.233 13.1292 24.5528 11.6704 23.2242C10.2637 21.9217 8.58345 21.1663 6.70785 20.8146C5.74401 20.6323 4.78016 20.5802 3.80329 20.6062C2.93062 20.6323 2.05794 20.7756 1.1983 20.8928C0.872673 20.9319 0.560074 20.9579 0.23445 20.997C0.143275 21.01 0.0390753 21.01 0.0390753 20.8667C0.0390753 20.489 0.013025 20.0983 0 19.7205C0 19.6294 0.0130252 19.5642 0.117225 19.5512C1.38065 19.4079 2.64407 19.2386 3.92051 19.1995C5.86123 19.1474 7.73683 19.447 9.53427 20.2025C11.7485 21.1272 13.4808 22.6381 14.7443 24.67C15.8253 26.4154 16.3984 28.33 16.5938 30.3749C16.8282 32.7064 16.4505 34.9467 15.669 37.1479C15.4215 37.8252 15.2262 38.5025 15.0048 39.1798C14.9657 39.3231 14.9006 39.3752 14.7443 39.3752C13.1943 39.4143 11.6443 39.4664 10.1074 39.5185C9.69057 39.5315 9.27377 39.5445 8.84395 39.5575C8.73975 39.5315 8.59647 39.6096 8.46622 39.4794Z" fill="#BB8785" />
                <path d="M23.7315 1.35533C23.966 1.49861 24.2525 1.51163 24.487 1.65491C22.5853 5.54937 21.1005 9.58711 20.0845 13.8072C19.6287 15.7219 19.264 17.6626 19.0035 19.6163C18.8862 20.476 18.8211 21.3226 18.7169 22.1822C18.7039 22.2083 18.6909 22.2083 18.6778 22.1822C18.5736 20.0331 18.3652 17.897 18.0005 15.774C17.6228 13.5858 17.1148 11.4236 16.4636 9.28753C15.656 6.68254 14.6662 4.1557 13.4679 1.72003C13.3767 1.55071 13.4158 1.48558 13.5981 1.45953C13.7414 1.43348 13.8977 1.42046 14.0279 1.35533C14.2363 1.27718 14.3145 1.36836 14.3926 1.53768C15.617 3.90823 16.659 6.35692 17.5186 8.89678C18.0657 10.5119 18.5346 12.153 18.8993 13.8202C18.9123 13.8853 18.9383 13.9505 18.9904 14.0156C19.0425 13.8072 19.0946 13.5988 19.1467 13.3904C19.9934 9.78248 21.2177 6.31784 22.8328 2.98345C23.0672 2.4885 23.3147 2.00658 23.5622 1.52466C23.6273 1.47256 23.6403 1.38138 23.7315 1.35533Z" fill="#BB8785" />
            </svg>
          <p><b>FLAHY</b>RECOVERY™</p>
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

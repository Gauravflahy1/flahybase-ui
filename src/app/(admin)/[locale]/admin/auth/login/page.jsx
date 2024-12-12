"use client";
import Image from "next/image";
import { login } from "@/actions/login";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { useEffect, useState } from "react";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useRouter } from "next/navigation";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import { adminRoutes } from "@/utils/routes";
import { useAppContext } from "@/context";
import { localstorageKeys } from "@/utils/constants";

export default function LoginPage() {
  const t = useTranslations("AdminLogin");
  const responseTranslation = useTranslations("responses");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { setAuthData } = useAppContext();
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    handleImageLoad()
  }, [imageLoaded]);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const validationSchema = Yup.object({
    email: Yup.string()
      .trim()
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

  const router = useRouter();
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
        const data = await login(email, password, "admin");
        if (data.errors) {
          toast.error(data.errors[0]?.message);
          return;
        }
        if (data.token) {
          setCookieInClient("auth_token", data.token);
          setCookieInClient("user_type", "admin");
          setCookieInClient("user", JSON.stringify(data.user));
          toast.success(
            data.message || `${responseTranslation("success.verifySuccesful")}`
          );
          router.replace(adminRoutes.dashboard);
        } else {
          setAuthData({
            authSecret: data.authSecret,
            qrCodeDataUrl: data.qrCodeDataUrl,
            email: email,
          });
          router.replace(adminRoutes.verify2fa);
        }
      } catch (err) {
        toast.error(err.message);
      } finally {
        setIsLoading(false);
      }
    },
  });

  useEffect(() => {
    if (!getCookieInClient(localstorageKeys.userType)) {
      router.replace(adminRoutes.login);
    }
  }, [router]);

  if (getCookieInClient(localstorageKeys.userType)) return null;

  //show loading until background image on auth pages not loaded
  if (!imageLoaded) {
    return <div className="flex min-h-screen items-center justify-center bg-gray-100 gap-5">
      <CircularProgressLoader color="green" />
      <span>Loading...</span>
    </div>
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <div className="flex flex-col items-center mb-6">
          <Image
            src="/images/flahybase-logo.svg"
            alt="Logo"
            width={345}
            height={48}
          />
        </div>

        <h2 className="text-xl font-bold text-black display-style">
          {t("welcomeText1")}
        </h2>
        <h2 className="text-xl font-bold text-black mb-3 display-style">
          {t("welcomeText2")}
        </h2>
        <p className="text-sm text-textGray mb-6">{t("heading")}</p>

        <form onSubmit={formik.handleSubmit} className="space-y-4">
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

          <PrimaryButton
            disabled={isLoading || !formik.isValid}
            type="submit"
            className="w-full bg-green-600 hover:darkGreen text-white py-2 rounded-lg"
          >
            {isLoading ? <CircularProgressLoader /> : `${t("loginButtonText")}`}
          </PrimaryButton>
        </form>
      </div>
    </div>
  );
}

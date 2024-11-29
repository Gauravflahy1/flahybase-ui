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
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useRouter } from "next/navigation";
import { labRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";

// Form validation schema
const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function LoginPage() {
  const t = useTranslations("AdminLogin");
  const [passwordVisible, setPasswordVisible] = useState(false); // State for toggling password visibility
  const router = useRouter(); // Router instance for navigation
  const [isLoading, setIsLoading] = useState(false);

  // Formik for form handling
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true)
      try {
        const { email, password } = values;
        const data = await login(email, password, "lab");

        //toast error message
        if (data.errors) {
          toast.error(data.errors[0]?.message);
          return;
        }
console.log({data})
        // Check for 2FA setup
        // if (data.is2FaEnableMissing) {
        //   sessionStorage.setItem("qrCodeDataUrl", data.qrCodeDataUrl);
        //   sessionStorage.setItem("email", email);
        //   router.replace("/organization/auth/verify");
        // } else if (data.token) {
        //   // Successful login
        //   sessionStorage.setItem("email", email);
        //   toast.success("Login successful");
        //   setTimeout(() => {
        //     router.replace("/organization/auth/verify");
        //   }, 500);
        // }

        //new scenario
        data.qrCodeDataUrl && sessionStorage.setItem("qrCodeDataUrl", data.qrCodeDataUrl);
        sessionStorage.setItem("email", email);
        router.replace(labRoutes.verify2fa);

      } catch (err) {
        toast.error(err.message || "Something went wrong"); // Show error notification
      } finally {
        setIsLoading(false)
      }
    },
  });

  // Redirect if the user is already logged in
  useEffect(() => {
    if (!getCookieInClient("user_type")) {
      router.replace(labRoutes.login);
    }
  }, [router]);

  // Prevent rendering if the user is logged in
  if (getCookieInClient("user_type")) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-[url('/images/auth-bg.svg')] bg-cover bg-center bg-no-repeat py-3">
      {/* Login Card */}
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[441px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <Image
            src="/images/flahybase-logo.svg"
            alt="Logo"
            width={345}
            height={48}
          />
        </div>

        {/* Welcome Header */}
        <h2 className="text-3xl font-semibold mb-2">Welcome</h2>
        <p className="text-sm text-gray-500 mb-6">
          Login to Lab Professional Account
        </p>

        {/* Login Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div className="text-left">
            <label className="text-13 font-semibold text-lightBlack">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter Email"
              className="border border-textGray rounded-md px-4 py-2 w-full mt-1 focus:outline-none"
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
              Password
            </label>
            <div className="flex items-center border border-textGray rounded-md mt-1">
              <input
                name="password"
                type={passwordVisible ? "text" : "password"}
                placeholder="Password"
                className="px-4 py-2 w-full rounded-l-lg focus:outline-none"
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
              className="w-full sm:min-w-[172px] bg-green-600 text-white py-2 rounded-lg"
            >
              Save
            </PrimaryButton>
            {/* <button
              className="w-full sm:min-w-[172px] h-[45.8px] bg-white whitespace-nowrap border border-primary text-primary text-base rounded-lg px-7 py-2 hover:text-white hover:bg-primary"
            >
              Skip for Now
            </button> */}
          </div>
        </form>
      </div>
    </div>
  );
}

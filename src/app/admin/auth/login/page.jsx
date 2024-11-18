"use client";
import Image from "next/image";
import { login } from "@/actions/login";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { setEncryptedCookie } from "@/actions/setEncryptedCookie";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { useEffect, useState } from "react";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useRouter } from "next/navigation";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { email, password } = values;
        const data = await login(email, password, "admin");
        console.log('data.is2FaEnableMissing', data.is2FaEnableMissing)

        if (data.is2FaEnableMissing) {
          sessionStorage.setItem("qrCodeDataUrl", data.qrCodeDataUrl);
          setTimeout(() => {
            window.location.href = "/admin/auth/verify";
          }, 500);
        }
        else
        
        if (data.token) {
          setEncryptedCookie("auth_token", data.token);
          setEncryptedCookie("user_type", "admin");
          toast.success("Login successful");
          setTimeout(() => {
            window.location.href = "/admin/dashboard";
          }, 500);
        }
      } catch (err) {
        toast.error(err.message);
      }
    },
  });

  useEffect(() => {
    if (!getCookieInClient("user_type")) {
      router.replace("/admin/auth/login");
    }
  }, [router]);

  if (getCookieInClient("user_type")) return null;

  return (
    <div className='flex h-screen items-center justify-center bg-[url("/bg_img.png")] bg-cover bg-center bg-no-repeat'>
      <div className='border border-gray-200 rounded-lg shadow-lg p-8 w-full max-w-md text-center bg-white/90 backdrop-blur-md'>
        <div className='flex flex-col items-center mb-6'>
          <Image
            src='/flahybaseIcon.png'
            alt='Logo'
            width={50}
            height={50}
            className='mb-2'
          />
          <h1 className='text-2xl font-bold'>
            <span>FLAHY</span>
            <span className='font-extrabold'>BASE</span>
          </h1>
        </div>

        <h2 className='text-xl font-semibold mb-2'>Welcome to</h2>
        <h2 className='text-xl font-semibold mb-4'>the Admin Dashboard</h2>
        <p className='text-gray-500 mb-6'>
          Please enter your login details to access the admin panel.
        </p>

        <form
          onSubmit={formik.handleSubmit}
          className='space-y-4'>
          <div>
            <input
              type='email'
              placeholder='Email'
              className='border border-gray-300 rounded-lg px-4 py-2 w-full'
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <div className='text-red-500 text-sm mt-1'>
                {formik.errors.email}
              </div>
            )}
          </div>

          <div>
            <div className='flex items-center border border-gray-300 rounded-lg'>
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder='Password'
                className='px-4 py-2 w-full rounded-l-lg'
                {...formik.getFieldProps("password")}
              />
              <span
                onClick={() => setPasswordVisible(!passwordVisible)}
                className='p-3 cursor-pointer'>
                <Image
                  src={passwordVisible ? eyeOpenIcon : eyeClosedIcon}
                  alt='Toggle Password Visibility'
                  width={18}
                  height={18}
                />
              </span>
            </div>
            {formik.touched.password && formik.errors.password && (
              <div className='text-red-500 text-sm mt-1'>
                {formik.errors.password}
              </div>
            )}
          </div>

          <PrimaryButton className='w-full bg-green-600 text-white py-2 rounded-lg'>
            {false ? <CircularProgressLoader /> : "Login"}
          </PrimaryButton>
        </form>
      </div>

      <footer className='absolute bottom-4 w-full text-center text-gray-500 text-sm'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer>
    </div>
  );
}

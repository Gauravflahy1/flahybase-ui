"use client";
import { useState } from "react";
import Image from "next/image";
import { login } from "@/actions/login";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";
import { setEncryptedCookie } from "@/actions/setEncryptedCookie";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import eyeClosedIcon from "@/ui/icons/eyeClosedIcon.svg";
import eyeOpenIcon from "@/ui/icons/eyeOpenIcon.svg";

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
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { email, password } = values;
        const data = await login(email, password, "lab");
        if (data.token) {
          // Store the token in the cookies
          setEncryptedCookie("auth_token", data.token.token);
          setEncryptedCookie("user_type", "organization");
          toast.success("Login successful");
          setTimeout(() => {
            window.location.href = "/organization/dashboard";
          }, 1500);
        }
      } catch (err) {
        toast.error(err.message); // Show error message if login fails
      }
    },
  });

  return (
    <div className='flex h-screen'>
      <div className='flex-1 flex items-center justify-center bg-gray-100'>
        <Image
          src='/loginSideImg.png'
          alt='Login Illustration'
          width={600}
          height={600}
        />
      </div>
      <div className='flex-1 flex flex-col justify-center items-center'>
        <div className='flex-1 flex flex-col justify-center items-left'>
          <div className='flex items-center mb-8'>
            <Image
              src='/flahybaseIcon.png'
              alt='Logo'
              width={50}
              height={50}
              className='mr-2' // Add spacing between the image and text
            />
            <h1 className='text-2xl'>
              <span>FLAHY</span>
              <span className='font-extrabold'>BASE</span>
            </h1>
          </div>

          <div className='text-left'>
            <h2 className='text-[30px]'>Welcome to</h2>
            <h2 className='text-[30px]'>the Lab Professional</h2>
            <p className='my-4 text-sm font-normal text-textGray'>
              Login to Lab Professional Account
            </p>
          </div>

          {/* Form with Formik */}
          <form
            onSubmit={formik.handleSubmit}
            className='w-[330px] h[41px]'>
            <div className='mb-4'>
              <input
                type='email'
                placeholder='Enter Email'
                className='border rounded p-2 w-full'
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && (
                <div className='text-red-500 text-sm'>
                  {formik.errors.email}
                </div>
              )}
            </div>

            <div className='mb-4'>
              <div className='flex items-center'>
                <input
                  type={passwordVisible ? "text" : "password"}
                  placeholder='Password'
                  className='border rounded-l p-2 w-full'
                  {...formik.getFieldProps("password")}
                />
                <span
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className='border-t border-r border-b p-3 cursor-pointer h-[41px]'>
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

            <PrimaryButton>Authenticate</PrimaryButton>
          </form>
        </div>
      </div>
      <footer className='absolute bottom-4 w-full flex justify-end text-gray-500 text-sm pr-8'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer>
    </div>
  );
}

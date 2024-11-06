"use client";
import Image from "next/image";
import { login } from "@/actions/login";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function LoginPage() {
  const cookieExpiryMinutes = process.env.NEXT_PUBLIC_COOKIE_EXPIRY_TIME;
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
          // Store the token in the browser's local storage
          localStorage.setItem("auth_token", data.token.token);
          document.cookie = `auth_token=${data.token.token}; path=/; max-age=${
            60 * cookieExpiryMinutes
          }`;
          localStorage.setItem("user_type", "organization");
          document.cookie = `user_type=organization; path=/; max-age=${
            60 * cookieExpiryMinutes
          }`;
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
          src='/path-to-your-image.jpg'
          alt='Login Illustration'
          width={600}
          height={600}
        />
      </div>
      <div className='flex-1 flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold mb-4'>Welcome to</h1>
        <div className='flex items-center mb-8'>
          <Image
            src='/logo.svg'
            alt='Logo'
            width={50}
            height={50}
          />
          <h2 className='ml-2 text-2xl font-bold'>FLAHYBASE</h2>
        </div>

        {/* Form with Formik */}
        <form
          onSubmit={formik.handleSubmit}
          className='w-64'>
          <div className='mb-4'>
            <input
              type='email'
              placeholder='Enter Organization Email'
              className='border rounded p-2 w-full'
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <div className='text-red-500 text-sm'>{formik.errors.email}</div>
            )}
          </div>

          <div className='mb-4'>
            <input
              type='password'
              placeholder='Enter Password'
              className='border rounded p-2 w-full'
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <div className='text-red-500 text-sm'>
                {formik.errors.password}
              </div>
            )}
          </div>

          <button
            type='submit'
            className='bg-black text-white py-2 px-8 rounded w-full'>
            Login
          </button>
        </form>
      </div>
      <footer className='absolute bottom-4 w-full text-center text-gray-500 text-sm'>
        2024 © Flahybase. All Rights Reserved
      </footer>
    </div>
  );
}

"use client";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import { checkLoginType } from "@/actions/userLogin/checkLoginType";
import { login_type } from "@/utils/constants";
import { useRouter } from "next/navigation";

const validationSchema = Yup.object({
  reportIdOrPhone: Yup.string().required(
    "Report ID or Phone Number is required"
  ),
});

export default function LoginPage() {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      reportIdOrPhone: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { reportIdOrPhone } = values;
        const data = await checkLoginType(reportIdOrPhone);
        const urlToRedirect = `/auth/${
          data.loginType === login_type.password ? "login" : "otp-verify"
        }?username=${reportIdOrPhone}`;
        router.push(urlToRedirect);
      } catch (err) {
        toast.error(err.message);
      }
    },
  });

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
            <span className='font-extrabold'>RECOVERY</span>
          </h1>
        </div>

        <h2 className='text-xl font-semibold mb-2'>Welcome to</h2>
        <h2 className='text-xl font-semibold mb-4'>the Patient Dashboard</h2>
        <p className='text-gray-500 mb-6'>
          Please enter your Report ID / Phone Number
        </p>

        <form
          onSubmit={formik.handleSubmit}
          className='space-y-4'>
          <div>
            <input
              type='text'
              placeholder='Enter Report ID / Phone Number'
              className='border border-gray-300 rounded-lg px-4 py-2 w-full'
              {...formik.getFieldProps("reportIdOrPhone")}
            />
            {formik.touched.reportIdOrPhone &&
              formik.errors.reportIdOrPhone && (
                <div className='text-red-500 text-sm mt-1 text-left'>
                  {formik.errors.reportIdOrPhone}
                </div>
              )}
          </div>

          <PrimaryButton className='w-full bg-green-600 text-white py-2 rounded-lg'>
            Continue
          </PrimaryButton>
        </form>
      </div>

      <footer className='absolute bottom-4 w-full text-center text-gray-500 text-sm'>
        {currentYear} © Flahybase. All Rights Reserved
      </footer>
    </div>
  );
}

"use client";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { verify2fa } from "@/actions/userLogin/2faVerification";
import { setEncryptedCookie } from "@/actions/setEncryptedCookie";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";

const validationSchema = Yup.object({
  code: Yup.string().required(
    "Code is required"
  ),
});
const Verift2fa = () => {
  const router = useRouter();
  const t = useTranslations('AdminVerify2FA-QR')
  const formik = useFormik({
    initialValues: {
      code: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { code } = values;
        const email = sessionStorage.getItem("email");
        const data = await verify2fa(code, email);
        setEncryptedCookie("auth_token", data.token);
        setEncryptedCookie("user_type", "admin");
        toast.success("Verification successful");
        setTimeout(() => {
          window.location.href = "/admin/dashboard";
        }, 500);

      } catch (err) {
        console.error(err.message);
      }
    },
  });

  const qrCodeDataUrl = sessionStorage.getItem("qrCodeDataUrl");
  
  return (
    <div className='flex h-screen items-center justify-center bg-[url("/bg_img.png")] bg-cover bg-center bg-no-repeat'>
      <div className='border border-gray-200 rounded-lg shadow-lg p-8 w-full max-w-md text-center bg-white/90 backdrop-blur-md'>
        <h2 className='text-xl font-semibold mb-4'>{t('heading')}</h2>
        <div className="flex items-center justify-center">
          {qrCodeDataUrl ? (
            <img
              src={qrCodeDataUrl}
              alt="QR Code"
              style={{ width: "200px", height: "200px" }}
            />
          ) : (
            <p>No QR Code available</p>
          )}

        </div>
        <p className='text-gray-500 mb-6'>
          {t('codeLabel')}
        </p>
        <form
          onSubmit={formik.handleSubmit}
          className='space-y-4'>
          <div>
            <input
              type='text'
              placeholder={t('placeholder')}
              className='border border-gray-300 rounded-lg px-4 py-2 w-full'
              {...formik.getFieldProps("code")}
            />
            {formik.touched.code &&
              formik.errors.code && (
                <div className='text-red-500 text-sm mt-1 text-left'>
                  {formik.errors.code}
                </div>
              )}
          </div>

          <PrimaryButton className='w-full bg-green-600 text-white py-2 rounded-lg'>
            {t('buttonText')}
          </PrimaryButton>
        </form>
      </div>
    </div>
  )
}

export default Verift2fa
"use client";
import * as Yup from "yup";
import { useFormik } from "formik";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { verify2fa } from "@/actions/userLogin/2faVerification";
import { setEncryptedCookie } from "@/actions/setEncryptedCookie";
import { toast } from "react-toastify";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { isValidNumber } from "@/utils/regex";
import { useAppContext } from "@/context";

const Verift2fa = () => {
  const router = useRouter();
  const t = useTranslations("AdminVerify2FA-QR");
  const responseTranslation = useTranslations("responses");
  const [isLoading, setIsLoading] = useState(false);
  const { authSecret } = useAppContext();

  const validationSchema = Yup.object({
    code: Yup.string().required(t("codeRequired")),
  });
  const formik = useFormik({
    initialValues: {
      code: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        const { code } = values;
        const email = sessionStorage.getItem("email") || "";
        const data = await verify2fa(code, email);
        if (data.errors) {
          toast.error(data.errors[0].message);
        } else {
          await setEncryptedCookie("auth_token", data.token);
          await setEncryptedCookie("user_type", "admin");
          toast.success(`${responseTranslation("success.verifySuccesful")}`);
          sessionStorage.removeItem("qrCodeDataUrl");
          router.push("/admin/dashboard");
        }
      } catch (error) {
        toast.error(error || `${responseTranslation("error.catchError")}`);
      } finally {
        setIsLoading(false);
      }
    },
  });

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(authSecret);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  const qrCodeDataUrl = sessionStorage.getItem("qrCodeDataUrl");

  return (
    <div className='flex min-h-screen items-center justify-center bg-[url("/images/auth-bg.svg")] bg-cover bg-center bg-no-repeat py-3'>
      <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
        <h2 className="text-xl text-black font-semibold mb-4">
          {t("heading")}
        </h2>
        {qrCodeDataUrl && (
          <p className="text-sm font-normal mb-6">
            {" "}
            {t.rich("scanQRText", {
              googleAuthenticator: (chunks) => <b>{chunks}</b>,
              microsoftAuthenticator: (chunks) => <b>{chunks}</b>,
              authyAuthenticator: (chunks) => <b>{chunks}</b>,
              iPasswordAuthenticator: (chunks) => <b>{chunks}</b>,
            })}
          </p>
        )}
        <div className="flex items-center justify-center">
          {qrCodeDataUrl && (
            <Image src={qrCodeDataUrl} alt="QR Code" width={200} height={200} />
          )}
        </div>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <div className="text-left">
              <label className="text-13 font-semibold text-lightBlack">
                {" "}
                {t("codeLabel")}
              </label>
            </div>
            <input
              name="code"
              type="text"
              placeholder={t("placeholder")}
              maxLength={6}
              onInput={(e) => {
                e.target.value = e.target.value
                  .replace(isValidNumber, "")
                  .slice(0, 6);
              }}
              className="border border-textGray rounded-md px-4 py-[10px] w-full mt-1 focus:outline-none text-sm text-lightBlack font-medium"
              {...formik.getFieldProps("code")}
            />
            {formik.touched.code && formik.errors.code && (
              <div className="text-red-500 text-xs font-medium mt-1 text-left">
                {formik.errors.code}
              </div>
            )}
          </div>

          {qrCodeDataUrl && authSecret && (
            <div className="space-y-2 rounded-md bg-green-50 p-4">
              <p className="text-sm font-medium text-green-800">
                {t("scanNotWorking")}
              </p>
              <p className="text-xs text-green-700">{t("copyAuthKey")}</p>
              <div className="flex items-center justify-between rounded-md bg-white px-3 py-2">
                <code className="text-sm text-left font-mono break-all">
                  {authSecret}
                </code>
                <button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2"
                  onClick={handleCopyCode}
                >
                  <Image
                    layout="fixed"
                    width={25}
                    height={25}
                    src="/copy.svg"
                    alt="Upload Icon"
                    // className="min-w-8 h-8 sm:w-[88px] sm:h-[88px]"
                  />
                  <span className="sr-only">Copy code</span>
                </button>
              </div>
            </div>
          )}

          <PrimaryButton
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 text-white py-2 rounded-lg"
          >
            {isLoading ? <CircularProgressLoader /> : `${t("buttonText")}`}
          </PrimaryButton>
        </form>
      </div>
    </div>
  );
};

export default Verift2fa;

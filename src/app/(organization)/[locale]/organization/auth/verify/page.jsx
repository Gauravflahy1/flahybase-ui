"use client";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { verify2fa } from "@/actions/userLogin/2faVerification";
import { toast } from "react-toastify";
import Image from "next/image";
import {
    deleteCookieInClient,
    setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { useState } from "react";
import { isValidNumber } from "@/utils/regex";

const validationSchema = Yup.object({
    code: Yup.string().required("Code is required"),
});

const Verify2fa = () => {
    const router = useRouter();
    const t = useTranslations("AdminVerify2FA-QR");
    const responseTranslation = useTranslations("responses");
    const [isLoading, setIsLoading] = useState(false);
    // Formik setup
    const formik = useFormik({
        initialValues: { code: "" },
        validationSchema,

        onSubmit: async (values) => {
            try {
                setIsLoading(true);
                const email = sessionStorage.getItem("email");
                const { code } = values;
                const data = await verify2fa(code, email);

                if (data.errors) {
                    toast.error(data.errors[0].message);
                    return;
                }
                setCookieInClient("auth_token", data.token);
                setCookieInClient("user_type", "organization");
                setCookieInClient("user", JSON.stringify(data.user));
                toast.success(`${responseTranslation("success.verifySuccesful")}`);
                router.replace("/organization/dashboard");
            } catch (err) {
                toast.error("An error occurred. Please try again.");
            } finally {
                setIsLoading(false);
            }
        },
    });

    const handleCopyCode = async () => {
        try {
            await navigator.clipboard.writeText(authSecret)
        } catch (err) {
            console.error("Failed to copy code:", err)
        }
    }

    const qrCodeDataUrl = sessionStorage.getItem("qrCodeDataUrl");
    const authSecret = sessionStorage.getItem("authSecret"); //for temporary

    return (
        <div className="flex h-screen items-center justify-center bg-[url('/images/auth-bg.svg')] bg-cover bg-center bg-no-repeat">
            <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
                {/* Header */}
                <h2 className="text-xl font-semibold mb-2">
                    {t("heading")}
                </h2>
                {qrCodeDataUrl &&
                    <p className="text-sm text-textGray mb-6"> {t.rich('scanQRText', {
                        googleAuthenticator: (chunks) => <b>{chunks}</b>,
                        microsoftAuthenticator: (chunks) => <b>{chunks}</b>,
                        authyAuthenticator: (chunks) => <b>{chunks}</b>,
                        iPasswordAuthenticator: (chunks) => <b>{chunks}</b>
                    })}</p>}
                {/* QR Code Section */}
                <div className="flex items-center justify-center mb-2">
                    {qrCodeDataUrl && (
                        <Image src={qrCodeDataUrl} alt="QR Code" width={200} height={200} />
                    )}
                </div>

                {/* Form */}
                <p className="text-sm text-textGray mb-6"> {t("codeLabel")}</p>
                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    {/* Input Field */}
                    <div>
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

                    {/* OR manually enter the code below */}
                    {(qrCodeDataUrl && authSecret) && (<div className="space-y-2 rounded-md bg-green-50 p-4">
                        <p className="text-sm font-medium text-green-800">{t("scanNotWorking")}</p>
                        <p className="text-xs text-green-700">
                            {t("copyAuthKey")}
                        </p>
                        <div className="flex items-center justify-between rounded-md bg-white px-3 py-2">
                            <code className="text-sm font-mono truncate">{authSecret}</code>
                            <button
                                variant="ghost"
                                size="sm"
                                className="h-8 px-2"
                                onClick={handleCopyCode}
                            >
                                <Image
                                    width={25}
                                    height={25}
                                    src="/copy.svg"
                                    alt="Copy Icon"
                                />
                                <span className="sr-only">Copy code</span>
                            </button>
                        </div>
                    </div>)}

                    {/* Submit Button */}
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

export default Verify2fa;

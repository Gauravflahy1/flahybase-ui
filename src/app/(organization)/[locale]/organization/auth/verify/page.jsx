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
    const qrCodeDataUrl = sessionStorage.getItem("qrCodeDataUrl");

    return (
        <div className="flex h-screen items-center justify-center bg-[url('/images/auth-bg.svg')] bg-cover bg-center bg-no-repeat">
            <div className="rounded-xl px-8 py-10 w-[calc(100%-30px)] max-w-[487px] text-center bg-white/30 backdrop-blur-md bg-opacity-20">
                {/* Header */}
                <h2 className="text-xl font-semibold mb-2">
                    {t("heading")}
                </h2>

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
                            className="border border-textGray rounded-md px-4 py-[10px] w-full mt-1 focus:outline-none text-sm text-lightBlack font-medium"
                            {...formik.getFieldProps("code")}
                        />
                        {formik.touched.code && formik.errors.code && (
                            <div className="text-red-500 text-xs font-medium mt-1 text-left">
                                {formik.errors.code}
                            </div>
                        )}
                    </div>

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

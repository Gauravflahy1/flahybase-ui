"use client";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { verify2fa } from "@/actions/userLogin/2faVerification";
import { setEncryptedCookie } from "@/actions/setEncryptedCookie";
import { toast } from "react-toastify";
import storageUtils from "@/utils/functions/storageUtils";
import Image from "next/image";

const validationSchema = Yup.object({
    code: Yup.string().required("Code is required"),
});

const Verify2fa = () => {
    const router = useRouter();
    const qrCodeDataUrl = storageUtils.getSessionStorage("qrCodeDataUrl");

    // Formik setup
    const formik = useFormik({
        initialValues: { code: "" },
        validationSchema,
        onSubmit: async (values) => {
            try {
                const email = storageUtils.getSessionStorage("email");
                if (!email) throw new Error("Email not found in session.");

                const { code } = values;
                const data = await verify2fa(code, email);

                setEncryptedCookie("auth_token", data.token);
                setEncryptedCookie("user_type", "organization");

                toast.success("Login successful");
                setTimeout(() => {
                    router.replace("/organization/dashboard");
                }, 500);
            } catch (err) {
                console.error("Verification error:", err);
                toast.error(err.message || "An error occurred. Please try again.");
            }
        },
    });


    return (
        <div className="flex h-screen items-center justify-center bg-[url('/bg_img.png')] bg-cover bg-center bg-no-repeat">
            <div className="border border-gray-200 rounded-lg shadow-lg p-8 w-full max-w-md text-center bg-white/90 backdrop-blur-md">
                {/* Header */}
                <h2 className="text-xl font-semibold mb-4">Verify</h2>

                {/* QR Code Section */}
                <div className="flex items-center justify-center mb-6">
                    {qrCodeDataUrl ? (
                        <Image
                            src={qrCodeDataUrl}
                            alt="QR Code"
                            className="w-[200px] h-[200px]"
                        />
                    ) : (
                        <p>No QR Code available</p>
                    )}
                </div>

                {/* Form */}
                <p className="text-gray-500 mb-6">Please enter the code</p>
                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    {/* Input Field */}
                    <div>
                        <input
                            type="text"
                            placeholder="Enter Code"
                            className="border border-gray-300 rounded-lg px-4 py-2 w-full"
                            {...formik.getFieldProps("code")}
                        />
                        {formik.touched.code && formik.errors.code && (
                            <div className="text-red-500 text-sm mt-1 text-left">
                                {formik.errors.code}
                            </div>
                        )}
                    </div>

                    {/* Submit Button */}
                    <PrimaryButton className="w-full bg-green-600 text-white py-2 rounded-lg">
                        Continue
                    </PrimaryButton>
                </form>
            </div>
        </div>
    );
};

export default Verify2fa;

import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useTranslations } from "next-intl";
import Image from "next/image";
import CloseModalButton from "@/components/shared/CloseModal";
import { toast } from "react-toastify";
import { emailPattern } from "@/utils/regex";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

const RestrictionForm = ({ onClose }) => {
    const t = useTranslations("landingPage.restrictionForm");
    const [isLoading, setIsLoading] = useState(false);
    const tMessages = useTranslations("landingPage");
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const validationSchema = Yup.object({
        email: Yup.string()
            .trim()
            .email(t("emailError"))
            .required(t("emailRequired")),
    });

    const handleSubmit = async (values, { resetForm, setFieldError }) => {
        setIsLoading(true)
        // Validate email format
        if (!values.email || !emailPattern.test(values.email)) {
            setFieldError("email", tMessages("footer.errorMessage"));
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/show-interest`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email: values.email }), // Sending email as JSON payload
                }
            );

            if (response.status === 200) {
                toast.success(tMessages("footer.successMessage"));
                resetForm();
                onClose();
            } else {
                const errorData = await response.json();
                setFieldError("email", errorData.message || tMessages("footer.errorMessage"));
            }
        } catch (error) {
            setFieldError("email", error?.data?.response?.message || tMessages("footer.errorMessage"));
        }
        finally {
            setIsLoading(false)
        }

    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="max-h-[80vh] overflow-y-auto relative bg-white w-11/12 md:w-2/3 lg:w-1/2 p-4 md:p-8 rounded-lg shadow-lg flex flex-col items-center text-center max-w-[1023px]">
                <div className="w-full flex justify-end">
                    <CloseModalButton onClose={onClose} />
                </div>
                <div className="flex justify-center">
                    <Image width={100} height={136} className="w-10 md:w-[100px]" src="/images/location-icon.svg" alt="location icon" />
                </div>
                <div className="font-medium text-sm md:text-[17px] md:leading-[30px] text-center text-gray-600 mt-8 max-w-[734px] mb-6">
                    <p>{t("message")}</p>
                    <p>{t("thankYou")}</p>
                </div>
                <Formik
                    initialValues={{ email: "" }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form className="">
                            <div className="email-section pb-6">
                                <div className="relative w-full">
                                    <Field
                                        type="email"
                                        name="email"
                                        placeholder={t("emailPlaceholder")}
                                        className="email-input"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`submit-button ${isLoading ? "cursor-not-allowed" : "cursor-pointer"} w-52`}
                                >
                                    {isLoading ? <CircularProgressLoader color="white" /> : `${t("submitButton")}`}
                                </button>
                            </div>
                            <ErrorMessage
                                name="email"
                                component="div"
                                className="flex items-start text-sm text-red-500 mt-1"
                            />
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default RestrictionForm;
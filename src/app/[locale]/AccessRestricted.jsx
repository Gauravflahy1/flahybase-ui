import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { toLowerCase } from "@/utils";
import CloseModalButton from "@/components/shared/CloseModal";
import { toast } from "react-toastify";

const RestrictionForm = ({ onClose }) => {
    const t = useTranslations("landingPage.restrictionForm");
    const tMessages= useTranslations("landingPage");
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const API_URL=process.env.NEXT_PUBLIC_API_URL;

    const validationSchema = Yup.object({
        email: Yup.string()
            .trim()
            .email(t("emailError"))
            .required(t("emailRequired")),
    });

    const handleSubmit = async(values, { resetForm, setFieldError  }) => {        
            // Validate email format
            if (!values.email || !emailPattern.test(values.email)) {
              setFieldError("email",tMessages("footer.errorMessage"));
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
                      
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="relative bg-white w-11/12 md:w-2/3 lg:w-1/2 p-6 rounded-lg shadow-lg flex flex-col items-center text-center max-w-[1023px]">
                <div className="w-full flex justify-end">
                <CloseModalButton onClose={onClose} />
                </div>
                <div className="flex justify-center">
                    <Image width={100} height={136} src="/images/location-icon.svg" alt="location icon" />
                </div>
                <div className="font-medium text-[17px] leading-[30px] text-center text-gray-600 mt-8 max-w-[734px] mb-6">
                    <p>{t("message")}</p>
                    <p>{t("thankYou")}</p>
                </div>

                <Formik
                    initialValues={{ email: "" }}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ isSubmitting }) => (
                        <Form className="email-section">
                            <div className="relative w-full">
                                <Field
                                    type="email"
                                    name="email"
                                    placeholder={t("emailPlaceholder")}
                                    className="email-input"
                                />
                                <ErrorMessage
                                    name="email"
                                    component="div"
                                    className="absolute text-sm text-red-500 mt-1"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="submit-button"
                            >
                                {t("submitButton")}
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default RestrictionForm;
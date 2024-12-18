import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { toLowerCase } from "@/utils";
import CloseModalButton from "@/components/shared/CloseModal";

const RestrictionForm = ({ onClose }) => {
    const t = useTranslations("landingPage.restrictionForm");

    const validationSchema = Yup.object({
        email: Yup.string()
            .trim()
            .email(t("emailError"))
            .required(t("emailRequired")),
    });

    const handleSubmit = (values, { resetForm }) => {
        //TODO
        console.log("Submitted Data:", toLowerCase(values.email));
        resetForm();
        onClose();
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

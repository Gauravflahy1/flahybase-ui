"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslations } from "next-intl";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import Image from "next/image";
import { adminApiRoutes } from "@/api/apiRoutes";
import { userTypes } from "@/utils/constants";
import { adminRoutes } from "@/utils/routes";
import { noSpacesRegex } from "@/utils/regex";
const AddNewPartner = () => {
    const t = useTranslations("adminAddNewPartner");
    const responseT = useTranslations("responses");
    const router = useRouter();
    const [roles, setRoles] = useState([])
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        getRoles()
    }, [])

    const getRoles = async () => {
        try {
            const response = await fetchWrapper(
                adminApiRoutes.getRoles
            );
            const data = await response;
            setRoles(data.data ?? [])
        } catch (error) {
            toast.error(error || `${responseT('error.catchError')}`)
        }
    };

    const validationSchema = Yup.object({
        name: Yup.string().max(50).matches(noSpacesRegex,t("validationMessages.invalid.name") ).required(t("validationMessages.required.name")),
        email: Yup.string().trim()
            .email(t("validationMessages.invalid.email"))
            .required(t("validationMessages.required.email")),
        contact: Yup.string()
            .matches(/^\d{10}$/, t("validationMessages.invalid.phone"))
            .required(t("validationMessages.required.phone")),
        address_line: Yup.string().required(t("validationMessages.required.address_line")),
        postal_code: Yup.string()
            .matches(/^\d{6}$/, t("validationMessages.invalid.postal_code"))
            .required(t("validationMessages.required.postal_code")),
        state: Yup.string().max(20).required(t("validationMessages.required.state")),
        city: Yup.string().max(20).required(t("validationMessages.required.city")),
    });

    const createPartner = async (values) => {
        setIsLoading(true)
        const roleId = roles.filter((role) => { return role.name == userTypes.admin })[0]?.id
        const payload = { ...values, role_id: roleId }
        try {
            const data = await fetchWrapper(
                adminApiRoutes.createPartner,
                {
                    method: "POST",
                    body: JSON.stringify(payload),
                }
            );

            if (data.errors) {
                toast.error(data.errors[0]?.message);
                return;
            }

            toast.success(data.message)
            setTimeout(() => {
                router.push(adminRoutes.partners)
            }, 500);
        } catch (error) {
            toast.error(error || `${responseT('error.catchError',)}`) // Handle any errors
        } finally {
            setIsLoading(false)
        }
    }

    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            contact: "",
            address_line: "",
            postal_code: "",
            state: "",
            city: ""
        },
        validationSchema,
        onSubmit: (values) => {
            createPartner(values)
        }
    });

    return (
        <div className="min-h-[calc(100vh-77px)] mx-auto p-4 bg-gray-100 rounded-lg">
            <div className="flex items-center gap-2 text-black bg-white mb-4 p-6 rounded">
                <button
                    onClick={() => router.back(-1)}
                // className="bg-gray-100 px-3 py-2 border rounded disabled:opacity-50"
                >
                    <Image src='/images/back-arrow.svg' alt="back-arrow" width={40} height={40} />
                </button>
                <div className="text-xl font-bold text-black">{t("title")}</div>
            </div>
            <form onSubmit={formik.handleSubmit} className="bg-white p-4 rounded min-h-[calc(100vh-213px)]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.name")}
                        </label>
                        <input
                            type="text"
                            id="name"
                            {...formik.getFieldProps("name")}
                            placeholder={t("form.placeholders.name")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.name && formik.errors.name
                                ? "border-red-500"
                                : "border-gray-300"
                                } `}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.name}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.email")}
                        </label>
                        <input
                            type="email"
                            id="email"
                            {...formik.getFieldProps("email")}
                            placeholder={t("form.placeholders.email")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.email && formik.errors.email
                                ? "border-red-500"
                                : "border-gray-300"
                                }`}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.email}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="contact"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.phone")}
                        </label>
                        <input
                            type="tel"
                            id="contact"
                            {...formik.getFieldProps("contact")}
                            placeholder={t("form.placeholders.phone")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.contact && formik.errors.contact
                                ? "border-red-500"
                                : "border-gray-300"
                                }`}
                        />
                        {formik.touched.contact && formik.errors.contact && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.contact}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="address_line"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.address_line")}
                        </label>
                        <input
                            type="text"
                            id="address_line"
                            placeholder={t("form.placeholders.address_line")}
                            {...formik.getFieldProps("address_line")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.address_line && formik.errors.address_line
                                ? "border-red-500"
                                : "border-gray-300"
                                } `}
                        />
                        {formik.touched.address_line && formik.errors.address_line && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.address_line}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="postal_code"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.postal_code")}
                        </label>
                        <input
                            type="text"
                            id="postal_code"
                            placeholder={t("form.placeholders.postal_code")}
                            {...formik.getFieldProps("postal_code")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.postal_code && formik.errors.postal_code
                                ? "border-red-500"
                                : "border-gray-300"
                                } `}
                        />
                        {formik.touched.postal_code && formik.errors.postal_code && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.postal_code}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="state"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.state")}
                        </label>
                        <input
                            type="text"
                            id="state"
                            placeholder={t("form.placeholders.state")}
                            {...formik.getFieldProps("state")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.state && formik.errors.state
                                ? "border-red-500"
                                : "border-gray-300"
                                } `}
                        />
                        {formik.touched.state && formik.errors.state && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.state}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="city"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.city")}
                        </label>
                        <input
                            type="text"
                            id="city"
                            placeholder={t("form.placeholders.city")}
                            {...formik.getFieldProps("city")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.city && formik.errors.city
                                ? "border-red-500"
                                : "border-gray-300"
                                } `}
                        />
                        {formik.touched.city && formik.errors.city && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.city}</p>
                        )}
                    </div>

                    {/* <div>
                        <label
                            htmlFor="gender"
                            className="block text-sm font-medium text-lightBlack pb-2"
                        >
                            {t("form.labels.gender")}
                        </label>
                        <select
                            id="gender"
                            {...formik.getFieldProps("gender")}
                            className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.gender && formik.errors.gender
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        >
                            <option value="">{t("form.genderOptions.default")}</option>
                            {gender.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {t(`form.genderOptions.${option.label.toLowerCase()}`)}
                                </option>
                            ))}
                        </select>
                        {formik.touched.gender && formik.errors.gender && (
                            <p className="text-red-500 text-xs font-medium mt-1">{formik.errors.gender}</p>
                        )}
                    </div> */}
                </div>
                <div className="mt-6 text-right">
                    <button
                        type="submit"
                        className="bg-primary text-white font-semibold px-6 py-3 rounded-md hover:bg-darkGreen"
                        disabled={isLoading}>
                        {isLoading ? <CircularProgressLoader /> : `${t("form.submitButton")}`}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddNewPartner;
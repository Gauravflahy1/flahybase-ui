"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { gender } from "@/utils/constants";
import { useTranslations } from "next-intl";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
const AddNewPartner = () => {
    const t = useTranslations("adminAddNewPartner");
    const router = useRouter();
    const [roles, setRoles] = useState([])
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        getRoles()
    }, [])

    const getRoles = async () => {
        try {
            const response = await fetchWrapper(
                `/api/admin/get-roles`
            );
            const data = await response;
            setRoles(data.data ?? [])
        } catch (error) {
            console.error("Error during GET request:", error);
        }
    };

    const validationSchema = Yup.object({
        first_name: Yup.string().required(t("validationMessages.required.firstName")),
        last_name: Yup.string().required(t("validationMessages.required.lastName")),
        email: Yup.string()
            .email(t("validationMessages.invalid.email"))
            .required(t("validationMessages.required.email")),
        contact: Yup.string()
            .matches(/^\d{10}$/, t("validationMessages.invalid.phone"))
            .required(t("validationMessages.required.phone")),
        date_of_birth: Yup.date().required(t("validationMessages.required.dob")),
        gender: Yup.string().required(t("validationMessages.required.gender"))
    });

    const addPatient = async (values) => {
        const roleId = roles.filter((role) => { return role.name == "admin" })[0]?.id
        const payload = { ...values, role_id: roleId }
        try {
            const data = await fetchWrapper(
                `/api/admin/create-partner`,
                {
                    method: "POST",
                    body: JSON.stringify(payload),
                }
            );
            toast.success(data.message)
            setTimeout(() => {
                router.push('/admin/partners')
            }, 500);

            if (data.errors) {
                toast.error(data.errors[0]?.message);
                return;
            }
        } catch (error) {
            console.error("Error during POST request:", error); // Handle any errors
        } finally {
            setIsLoading(false)

        }
    }

    const formik = useFormik({
        initialValues: {
            first_name: "",
            middle_name: "",
            last_name: "",
            email: "",
            contact: "",
            customerId: "",
            date_of_birth: "",
            gender: ""
        },
        validationSchema,
        onSubmit: (values) => {
            addPatient(values)
        }
    });

    return (
        <div className="h-screen mx-auto p-4 bg-gray-100 rounded-lg shadow-md">
            <div className="flex items-center gap-2 text-black bg-white mb-4 p-6 border rounded">
                <button
                    onClick={() => router.back(-1)}
                    className="bg-gray-100 px-3 py-2 border rounded disabled:opacity-50"
                >
                    {"<"}
                </button>
                <div className="text-2xl font-semibold">{t("title")}</div>
            </div>
            <form onSubmit={formik.handleSubmit} className="bg-white p-4 border rounded">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label
                            htmlFor="first_name"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.firstName")}
                        </label>
                        <input
                            type="text"
                            id="first_name"
                            {...formik.getFieldProps("first_name")}
                            placeholder={t("form.placeholders.firstName")}
                            className={`mt-1 block w-full border ${formik.touched.first_name && formik.errors.first_name
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        />
                        {formik.touched.first_name && formik.errors.first_name && (
                            <p className="text-red-500 text-sm">{formik.errors.first_name}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="middle_name"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.middleName")}
                        </label>
                        <input
                            type="text"
                            id="middle_name"
                            {...formik.getFieldProps("middle_name")}
                            placeholder={t("form.placeholders.middleName")}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="last_name"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.lastName")}
                        </label>
                        <input
                            type="text"
                            id="last_name"
                            {...formik.getFieldProps("last_name")}
                            placeholder={t("form.placeholders.lastName")}
                            className={`mt-1 block w-full border ${formik.touched.last_name && formik.errors.last_name
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        />
                        {formik.touched.last_name && formik.errors.last_name && (
                            <p className="text-red-500 text-sm">{formik.errors.last_name}</p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.email")}
                        </label>
                        <input
                            type="email"
                            id="email"
                            {...formik.getFieldProps("email")}
                            placeholder={t("form.placeholders.email")}
                            className={`mt-1 block w-full border ${formik.touched.email && formik.errors.email
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500 text-sm">{formik.errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="contact"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.phone")}
                        </label>
                        <input
                            type="tel"
                            id="contact"
                            {...formik.getFieldProps("contact")}
                            placeholder={t("form.placeholders.phone")}
                            className={`mt-1 block w-full border ${formik.touched.contact && formik.errors.contact
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        />
                        {formik.touched.contact && formik.errors.contact && (
                            <p className="text-red-500 text-sm">{formik.errors.contact}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="customerId"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.customerId")}
                        </label>
                        <input
                            type="text"
                            id="customerId"
                            {...formik.getFieldProps("customerId")}
                            placeholder={t("form.placeholders.customerId")}
                            className={`mt-1 block w-full border ${formik.touched.customerId && formik.errors.customerId
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        />
                        {formik.touched.customerId && formik.errors.customerId && (
                            <p className="text-red-500 text-sm">{formik.errors.customerId}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="date_of_birth"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.dob")}
                        </label>
                        <input
                            type="date"
                            id="date_of_birth"
                            {...formik.getFieldProps("date_of_birth")}
                            className={`mt-1 block w-full border ${formik.touched.date_of_birth && formik.errors.date_of_birth
                                ? "border-red-500"
                                : "border-gray-300"
                                } rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                        />
                        {formik.touched.date_of_birth && formik.errors.date_of_birth && (
                            <p className="text-red-500 text-sm">{formik.errors.date_of_birth}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="gender"
                            className="block text-sm font-medium text-gray-700 pb-1"
                        >
                            {t("form.labels.gender")}
                        </label>
                        <select
                            id="gender"
                            {...formik.getFieldProps("gender")}
                            className={`mt-1 block w-full border ${formik.touched.gender && formik.errors.gender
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
                            <p className="text-red-500 text-sm">{formik.errors.gender}</p>
                        )}
                    </div>
                </div>
                <div className="mt-6 text-right">
                    <button
                        type="submit"
                        className="px-6 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                        disabled={isLoading}>
                        {isLoading ? <CircularProgressLoader /> : `${t("form.submitButton")}`}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddNewPartner;
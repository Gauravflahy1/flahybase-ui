"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { gender, userTypes } from "@/utils/constants";
import { useTranslations } from "next-intl";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import Image from "next/image";
import { adminApiRoutes } from "@/api/apiRoutes";
import { adminRoutes } from "@/utils/routes";
import { isValidNumber, noSpacesRegex } from "@/utils/regex";
import InputField from "@/ui/form/InputField";
import { toLowerCase } from "@/utils";
const AddNewPatient = () => {
  const t = useTranslations("adminAddNewPatient");
  const responseTranslation = useTranslations("responses");
  const router = useRouter();
  const [roles, setRoles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getRoles();
  }, []);

  const getRoles = async () => {
    try {
      const response = await fetchWrapper(adminApiRoutes.getRoles);
      const data = await response;
      setRoles(data.data ?? []);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    }
  };

  const validationSchema = Yup.object({
    first_name: Yup.string()
      .max(50, t("validationMessages.max.firstName"))
      .matches(noSpacesRegex, t("validationMessages.invalid.firstName"))
      .required(t("validationMessages.required.firstName")),
    last_name: Yup.string()
      .matches(noSpacesRegex, t("validationMessages.invalid.lastName"))
      .required(t("validationMessages.required.lastName")),
    email: Yup.string()
      .trim()
      .transform((value) => value && value.toLowerCase())
      .email(t("validationMessages.invalid.email"))
      .required(t("validationMessages.required.email")),
    contact: Yup.string()
      .matches(/^\d{10}$/, t("validationMessages.invalid.phone"))
      .required(t("validationMessages.required.phone")),
    date_of_birth: Yup.date()
      .max(new Date(), `${t("validationMessages.invalid.dob")}`)
      .required(t("validationMessages.required.dob")),
    gender: Yup.string().required(t("validationMessages.required.gender")),
  });

  const addPatient = async (values) => {
    setIsLoading(true);
    const roleId = roles.filter((role) => {
      return role.name == userTypes.admin;
    })[0]?.id;
    const payload = { ...values, role_id: roleId , email: toLowerCase(values.email)};

    try {
      const data = await fetchWrapper(adminApiRoutes.createPatient, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (data.errors) {
        setIsLoading(false)
        toast.error(data.errors[0]?.message);
        return;
      }
      toast.success(data.message);
      setTimeout(() => {
        router.push(adminRoutes.patients);
      }, 500);
    } catch (error) {
      toast.error(error || `${responseTranslation("error.catchError")}`);
    }
  };

  const formik = useFormik({
    initialValues: {
      first_name: "",
      middle_name: "",
      last_name: "",
      email: "",
      contact: "",
      date_of_birth: "",
      gender: "",
      created_by: "",
    },
    validationSchema,
    onSubmit: (values) => {
      addPatient(values);
    },
  });

  return (
    <div className="min-h-[calc(100vh-77px)] mx-auto p-4 bg-gray-100 rounded-lg">
      <div className="flex items-center gap-2 text-black bg-white mb-4 p-6 rounded">
        <button
          onClick={() => router.back(-1)}
        >
          <Image
            className="cursor-pointer"
            src="/images/back-arrow.svg"
            alt="back-arrow"
            width={40}
            height={40}
          />
        </button>
        <div className="text-xl font-bold text-black">{t("title")}</div>
      </div>
      <form
        onSubmit={formik.handleSubmit}
        className="bg-white p-4 rounded min-h-[calc(100vh-213px)]"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="first_name"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t("form.labels.firstName")}
            </label>
            <InputField
              type="text"
              id="first_name"
              maxLength={50}
              {...formik.getFieldProps("first_name")}
              placeholder={t("form.placeholders.firstName")}
              className={` ${formik.touched.first_name && formik.errors.first_name
                ? "border-red-500"
                : "border-gray-300"
                } font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none`}
            />
            {formik.touched.first_name && formik.errors.first_name && (
              <p className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.first_name}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="middle_name"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t.rich("form.labels.middleName", {
                  optional: <span className="text:sm font-light">{t("form.labels.optional")}</span>,
                })}
            </label>
            <InputField
              type="text"
              id="middle_name"
              maxLength={50}
              {...formik.getFieldProps("middle_name")}
              placeholder={t("form.placeholders.middleName")}
              className="font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="last_name"
              className="block text-sm font-medium text-lightBlack pb-2"
              >
              {t("form.labels.lastName")}
            </label>
            <InputField
              type="text"
              id="last_name"
              maxLength={50}
              {...formik.getFieldProps("last_name")}
              placeholder={t("form.placeholders.lastName")}
              className={` ${formik.touched.last_name && formik.errors.last_name
                ? "border-red-500"
                : "border-gray-300"
                } font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none`}
            />
            {formik.touched.last_name && formik.errors.last_name && (
              <p className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.last_name}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t("form.labels.email")}
            </label>
            <InputField
              type="email"
              id="email"
              {...formik.getFieldProps("email")}
              placeholder={t("form.placeholders.email")}
              className={` ${formik.touched.email && formik.errors.email
                ? "border-red-500"
                : "border-gray-300"
                } font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none`}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t("form.labels.phone")}
            </label>
            <InputField
              type="tel"
              id="contact"
              {...formik.getFieldProps("contact")}
              placeholder={t("form.placeholders.phone")}
              maxLength={10}
              onInput={(e) => {
                e.target.value = e.target.value.replace(isValidNumber, "").slice(0, 10);
              }}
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
              htmlFor="date_of_birth"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t("form.labels.dob")}
            </label>
            <InputField
              type="date"
              id="date_of_birth"
              {...formik.getFieldProps("date_of_birth")}
              className={` ${formik.touched.date_of_birth && formik.errors.date_of_birth
                ? "border-red-500"
                : "border-gray-300"
                } font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none`}
            />
            {formik.touched.date_of_birth && formik.errors.date_of_birth && (
              <p className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.date_of_birth}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="gender"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t("form.labels.gender")}
            </label>
            <select
              id="gender"
              {...formik.getFieldProps("gender")}
              className={` border ${formik.touched.gender && formik.errors.gender
                ? "border-red-500"
                : "border-gray-300"
                } font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none bg-white`}
            >
              <option value="">{t("form.genderOptions.default")}</option>
              {gender.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(`form.genderOptions.${option.label.toLowerCase()}`)}
                </option>
              ))}
            </select>
            {formik.touched.gender && formik.errors.gender && (
              <p className="text-red-500 text-xs font-medium mt-1">
                {formik.errors.gender}
              </p>
            )}
          </div>
        </div>
        <div className="mt-6 text-right">
          <button
            type="submit"
            disabled={isLoading}
            className={`${isLoading}? "opacity-50 cursor-not-allowed"
                : "" px-6 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500`}
          >
            {isLoading ? (
              <CircularProgressLoader />
            ) : (
              `${t("form.submitButton")}`
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddNewPatient;

"use client";
import "../auth.css";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import { gender, localstorageKeys, userTypes } from "@/utils/constants";
import { useRouter } from "next/navigation";
import {
  getCookieInClient,
  setCookieInClient,
} from "@/utils/functions/getCookieInClient";
import { isValidPhoneNumber } from "@/utils/functions/helperFunctions";
import { toast } from "react-toastify";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { patientRoutes, publicRoutes } from "@/utils/routes";
import { useTranslations } from "next-intl";
import fetchWrapper from "@/api/fetchWrapper";
import { patientApiRoutes } from "@/api/apiRoutes";
import * as Yup from "yup";
import { useFormik } from "formik";
import InputField from "@/ui/form/InputField";
import { isValidNumber, noSpacesRegex } from "@/utils/regex";
import { getValidPayload, todayDate, toLowerCase } from "@/utils";
import Select from "@/ui/form/Select";

export default function Signup() {
  // hooks
  const router = useRouter();
  const t = useTranslations();
  const optionsT = useTranslations("adminAddNewPatient");
  //Local states
  const [loading, setLoading] = useState();
  const [error, setError] = useState("");
  const [otpSentStatus, setOtpSentStatus] = useState("");
  const [otp, setOtp] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState("");
  const loggedInUser = JSON.parse(getCookieInClient(localstorageKeys.user));
  const reportId = getCookieInClient(localstorageKeys.loginUserId);
  const translatedGenderOptions = gender.map((option) => ({
    ...option,
    label: optionsT(`form.genderOptions.${option.value}`),
  }));

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .max(50)
      .matches(
        noSpacesRegex,
        t("adminAddNewPatient.validationMessages.invalid.firstName")
      )
      .required(t("adminAddNewPatient.validationMessages.required.firstName")),
    middleName: Yup.string().max(50),

    lastName: Yup.string()
      .max(50)
      .matches(
        noSpacesRegex,
        t("adminAddNewPatient.validationMessages.invalid.lastName")
      ),
      // .required(t("adminAddNewPatient.validationMessages.required.lastName")),
    email: Yup.string()
      .trim()
      .email(t("adminAddNewPatient.validationMessages.invalid.email"))
      .required(t("adminAddNewPatient.validationMessages.required.email")),
    phoneNumber: Yup.string()
      .matches(
        /^\d{10}$/,
        t("adminAddNewPatient.validationMessages.invalid.phone")
      )
      .required(t("adminAddNewPatient.validationMessages.required.phone")),
    dob: Yup.string().required(
      t("adminAddNewPatient.validationMessages.required.dob")
    ),

    gender: Yup.string().required(
      t("adminAddNewPatient.validationMessages.required.gender")
    ),
  });

  // form
  const formik = useFormik({
    initialValues: {
      firstName: "",
      middleName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      dob: "",
      // otp: "",
      gender: "",
    },
    validationSchema,
    onSubmit: (values) => {
      handleFormSubmit(values);
    },
  });

  // useEffect
  useEffect(() => {
    if (loggedInUser && Object.keys(loggedInUser).length) {
      formik.setValues({
        firstName: loggedInUser.first_name || "",
        middleName: loggedInUser.middle_name || "",
        lastName: loggedInUser.last_name || "",
        email: loggedInUser.email || "",
        phoneNumber: loggedInUser.contact || "",
        dob: loggedInUser.date_of_birth,
        gender: loggedInUser.gender || "",
      });
    }
  }, []);

  // function for send otp and verify number
  // const handleVerifyNumber = async () => {
  //   if (!formik.values.phoneNumber) {
  //     setError(t("patientModule.enterPhoneNumber"));
  //     return false;
  //   }

  //   if (
  //     formik?.values.phoneNumber &&
  //     isValidPhoneNumber(formik.values.phoneNumber)
  //   ) {
  //     try {
  //       if (!!loggedInUser?.contact) {
  //         await fetchWrapper(patientApiRoutes.sendOtp, {
  //           method: "POST",
  //           body: JSON.stringify({ contact: formik.values.phoneNumber }),
  //         }).then((res) => {
  //           if (res.errors) {
  //             toast.error(res.errors[0].message);
  //             setError(res.errors[0].message);
  //             return;
  //           }

  //           setOtpSentStatus(res.message);
  //           setOtp(true);
  //         });
  //         return;
  //       }
  //       await fetchWrapper(patientApiRoutes.verifyContact, {
  //         method: "POST",
  //         body: JSON.stringify(getValidPayload
  //           ({
  //             contact: formik.values.phoneNumber,
  //             report_id: reportId,
  //           })),
  //       }).then((res) => {
  //         if (res.errors) {
  //           toast.error(res.errors[0].message);
  //           setError(res.errors[0].message);
  //           return;
  //         }
  //         setOtpSentStatus(res.message);
  //         setOtp(true);
  //       });
  //     } catch (err) {
  //       console.log({ err });
  //     }
  //   }
  // };

  const handleChangeTerms = () => setAcceptTerms((prev) => !prev);

  const handleFormSubmit = async (values) => {
    // API Call to save user details
    if (!acceptTerms) {
      toast.error(t("patientModule.checktermAndCondition"));
      return;
    }
    try {
      setLoading(true);
      const requestedPayload = {
        first_name: values.firstName,
        middle_name: values.middleName,
        last_name: values.lastName,
        email: toLowerCase(values.email),
        contact: values.phoneNumber,
        user_type: userTypes.user,
        date_of_birth: values.dob,
        gender: values.gender,
        consent: acceptTerms,
        // otp: values.otp,
      };
      await fetchWrapper(patientApiRoutes.newUser, {
        method: "POST",
        body: JSON.stringify(requestedPayload),
      }).then((response) => {
        if (response?.errors) {
          toast.error(response?.errors[0]?.message);
          return;
        }
        setCookieInClient(localstorageKeys.loginUserId, values.phoneNumber);
        if (response.token) {
          setCookieInClient(localstorageKeys.token, response.token);
        }
        toast.success(response.message);
        // Redirect to reset password page
        router.push(patientRoutes.verifyOtp);
        // router.push(patientRoutes.setPassword);
      });
    } catch (error) {
      console.log({ error });
    } finally {
      setLoading(false);
    }
  };

  const handleTermsAndConditions = (link) => window.open(link, '_blank');

  return (
    <div>
      <p className="text-sm text-textGray mb-6 ">
        {/* {t("patientModule.enterLoginDetails")} */}
      </p>
      <form onSubmit={formik.handleSubmit}>
        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <InputField
              name="firstName"
              label={t("adminAddNewPatient.form.labels.firstName")}
              type="text"
              maxLength={50}
              placeholder={t("adminAddNewPatient.form.placeholders.firstName")}
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.firstName}
              touched={formik.touched.firstName}
              className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${(formik.touched.firstName && formik.errors.firstName)
                ? "border-red-500"
                : "border-gray-300"
                }`}
            />
          </div>

          <div className="w-full sm:w-1/2">
            <InputField
              name="middleName"
              label={`${t.rich("adminAddNewPatient.form.labels.middleName", {
                optional: "",
              })} ${t("adminAddNewPatient.form.labels.optional")}`}
              type="text"
              maxLength={50}
              placeholder={t("adminAddNewPatient.form.placeholders.middleName")}
              value={formik.values.middleName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.middleName}
              touched={formik.touched.middleName}
              className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.middleName && formik.errors.middleName
                ? "border-red-500"
                : "border-gray-300"
                } `}
            />
          </div>
        </div>

        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <InputField
              name="lastName"
              label={t("adminAddNewPatient.form.labels.lastName")}
              type="text"
              maxLength={50}
              placeholder={t("adminAddNewPatient.form.placeholders.lastName")}
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.lastName}
              touched={formik.touched.lastName}
              className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.lastName && formik.errors.lastName
                ? "border-red-500"
                : "border-gray-300"
                } `}
            />
          </div>
          <div className="w-full sm:w-1/2">
            <InputField
              name="email"
              label={t("adminAddNewPatient.form.labels.email")}
              type="email"
              placeholder={t("adminAddNewPatient.form.placeholders.email")}
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.email}
              touched={formik.touched.email}
              disabled={loggedInUser?.email ? true : false}
              className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.email && formik.errors.email
                ? "border-red-500 "
                : "border-gray-300"
                } ${loggedInUser?.email && "cursor-not-allowed"} `}
            />
          </div>
        </div>

        <div className="flex gap-4 text-left justify-between flex-wrap sm:flex-nowrap sm:mb-6 mb-4">
          <div className="w-full sm:w-1/2">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-lightBlack pb-2"
            >
              {t("adminAddNewPatient.form.labels.phone")}
            </label>
            <div className="relative">
              <input
                id="phone"
                name="phoneNumber"
                type="tel"
                placeholder={t("AdminAccountSettings.Profile.phonePlaceholder")}
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                onInput={(e) => {
                  e.target.value = e.target.value
                    .replace(isValidNumber, "")
                    .slice(0, 10);
                }}
                error={formik.errors.phoneNumber}
                touched={formik.touched.phoneNumber}
                disabled={loggedInUser?.contact ? true : false}
                className="h-[42px] text-lightBlack border border-inputBorder rounded  py-[10px] px-3 w-full focus:outline-none text-sm font-medium pr-20"
              />
              {/* <span
                onClick={handleVerifyNumber} // Handle verify action
                className="absolute right-1 top-1/2 transform -translate-y-1/2 px-2 py-2 mt-[2px] text-primary text-sm rounded-md focus:outline-none cursor-pointer"
              >
                {otp ? (
                  <Image
                    src="/images/verifiedIcon.svg"
                    alt="Account Settings Icon"
                    width={15}
                    height={15}
                    className="mr-2"
                  />
                ) : (
                  t("patientModule.verify")
                )}
              </span> */}
            </div>
            {formik.touched.phoneNumber && formik.errors.phoneNumber ? (
              <p className={`text-sm text-red-500 mt-1 `}>
                {formik.errors.phoneNumber}
              </p>
            ) : otpSentStatus ? (
              <span className="text-sm text-green-500 mb-4 ">
                {otpSentStatus}
              </span>
            ) : null}
          </div>
          <div className="w-full sm:w-1/2">
            <InputField
              name="dob"
              max={todayDate}
              label={t("adminAddNewPatient.form.labels.dob")}
              type="date"
              value={formik.values.dob}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.errors.dob}
              touched={formik.touched.dob}
              className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.touched.dob && formik.errors.dob
                ? "border-red-500"
                : "border-gray-300"
                } `}
            />
          </div>
        </div>

        <div className="flex gap-4 text-left justify-between flex-wrap  sm:flex-nowrap sm:mb-6 mb-4">
          {/* <div className="w-full sm:w-1/2">
            <InputField
              name="otp"
              label={t("adminAddNewPatient.form.labels.otp")}
              type="text"
              disabled={otp ? false : true}
              placeholder={t("adminAddNewPatient.form.placeholders.otp")}
              value={formik.values.otp}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none ${formik.errors.otp && formik.touched.phoneNumber
                ? "border-red-500"
                : "border-gray-300"
                } `}
            />
            {formik.errors.otp && formik.touched.phoneNumber && (
              <p className={`text-sm text-red-500 mt-1 `}>
                {formik.errors.otp}
              </p>
            )}
          </div> */}
          <div className="w-full sm:w-1/2">
            <Select
              name="gender"
              label={optionsT("form.labels.gender")}
              options={translatedGenderOptions}
              value={formik.values.gender}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            {formik.touched.gender && formik.errors.gender && (
              <p className={`text-sm text-red-500 mt-1 `}>
                {formik.errors.gender}
              </p>
            )}
          </div>
        </div>
        <div className="flex gap-1 text-left mb-6">
          <input
            type="checkbox"
            id="terms"
            name={"acceptTerms"}
            className="scale-150 mr-3"
            checked={acceptTerms}
            onChange={handleChangeTerms}
          />
          <label className="text-sm text-[#818995]">
            {t("patientModule.termsAndConditions.acceptTerms")}{" "}
            <span onClick={() => handleTermsAndConditions(publicRoutes.terms)} className="text-primary cursor-pointer">
              {t("patientModule.termsAndConditions.termsAndConditions")}
            </span>{" "}
            {t("patientModule.termsAndConditions.and")}{" "}
            <span onClick={() => handleTermsAndConditions(publicRoutes.privacy)} className="text-primary cursor-pointer">
              {t("patientModule.termsAndConditions.privacyPolicy")}
            </span>
            .
          </label>
        </div>
        <PrimaryButton type={"submit"}>
          {loading ? <CircularProgressLoader /> : `${t("patientModule.continueProfile")}`}
        </PrimaryButton>
      </form>{" "}
    </div>
  );
}

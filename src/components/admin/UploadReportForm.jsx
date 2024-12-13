"use client";
import React, { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import Select from "@/ui/form/Select";
import Image from "next/image";
import {
  defaultLocale,
  fileType,
  gender,
  imageMaxSize,
  localstorageKeys,
  REPORT_TYPE,
} from "@/utils/constants";
import { useFormik } from "formik";
import * as Yup from "yup";
import fetchWrapper from "@/api/fetchWrapper";
import { adminApiRoutes } from "@/api/apiRoutes";
import { toast } from "react-toastify";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { isValidNumber, noSpacesRegex } from "@/utils/regex";
import dayjs from "dayjs";
import { usePathname, useRouter } from "next/navigation";
import { adminRoutes } from "@/utils/routes";
import { getValidPayload } from "@/utils";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default function UploadTestReportForm({
  onClose,
  specimen,
  setShowUploadReportModal,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("adminUploadReportForm");
  const formT = useTranslations("adminAddNewPatient");
  const responseT = useTranslations("responses");
  const patientT = useTranslations("");
  const [files, setFiles] = useState([]);
  const [cancerTypes, setCancerTypes] = useState([]);
  const [reportId, setReportId] = useState("");
  const [lookupFields, setLookupFields] = useState(true);
  const [pushNotification, setPushNotification] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingLookUp, setLoadingLookup] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingNotify, setLoadingNotify] = useState(false);
  const [disableInputs, setDisableInputs] = useState(false);
  const [userData, setUserData] = useState({});
  const Authorization = `Bearer ${getCookieInClient("auth_token")}`;
  const deviceToken = `${getCookieInClient("deviceToken")}`;
  const locale = getCookieInClient('NEXT_LOCALE') || defaultLocale

  const translatedGenderOptions = gender.map((option) => ({
    ...option,
    label: formT(`form.genderOptions.${option.value}`),
  }));

  useEffect(() => {
    const fetchSpecimen = async () => {
      try {
        const response = await fetchWrapper(
          `${adminApiRoutes.reportFilter}/${specimen.specimenId}`
        );
        const data = response.data;
        if (response.errors) {
          setLookupFields(false);
          setDisableInputs(false);
          personalInfoFormik.setValues({
            ...personalInfoFormik.values,
            first_name: "",
            middle_name: "",
            last_name: "",
            email: "",
            contact: "",
            gender: "",
            cancerId: "",
            date_of_birth: "",
          });
          toast.error(response.errors[0]?.message);
          return;
        }
        setDisableInputs(true);
        // Ensure response exists and set state accordingly
        if (data) {
          setUserData(data)
          // Use Formik's `setValues` to update form fields
          personalInfoFormik.setValues({
            ...personalInfoFormik.values,
            first_name: data?.first_name || "",
            middle_name: data?.middle_name || "",
            last_name: data?.last_name || "",
            email: data?.email || "",
            contact: data?.contact || "",
            gender: data?.gender || "",
            cancerId: data?.cancer_id || "",
            date_of_birth: (data.date_of_birth && dayjs(data.date_of_birth).format("YYYY-MM-DD")) || "",
          });
          setReportId(data?.report_id);
        }
        setLookupFields(false);
      } catch (error) {
        toast.error(error.message || `${responseT("error.catchError")}`);
      } finally {
        setLoadingLookup(false);
      }
    };
    specimen && fetchSpecimen();
  }, [specimen]);

  // Validation schema for Personal Info Form
  const personalInfoValidationSchema = Yup.object({
    specimenId: Yup.string()
      .trim()
      .required(`${t("validation.specimenId")}`),
    first_name: Yup.string()
      .max(50)
      .matches(noSpacesRegex, `${t("validation.invalid.firstName")}`)
      .required(`${t("validation.firstName")}`),
    last_name: Yup.string()
      .max(50)
      .matches(noSpacesRegex, `${t("validation.invalid.lastName")}`)
      .required(`${t("validation.lastName")}`),
    middle_name: Yup.string()
      .max(50)
      .matches(noSpacesRegex, `${t("validation.invalid.middleName")}`),
    email: Yup.string()
      .email(`${t("validation.email.invalid")}`)
      .required(`${t("validation.email.required")}`),
    gender: Yup.string().required(`${t("validation.gender")}`),
    cancerId: Yup.string().required(`${t("validation.cancerId")}`),
    date_of_birth: Yup.date()
      .max(new Date(), `${t("validation.dob.valid")}`)
      .required(`${t("validation.dob.required")}`),
    contact: Yup.string()
      .matches(/^\d{10}$/, `${t("validation.contact.valid")}`)
      .required(`${t("validation.contact.valid")}`),
    // File validation schema
    file: Yup.array()
      .min(1, `${t("validation.files.min")}`)
      .required(`${t("validation.files.required")}`),
  });

  const validationSchema = Yup.object({
    specimenId: Yup.string()
      .trim()
      .required(`${t("validation.specimenId")}`),
    first_name: Yup.string()
      .max(50)
      .matches(noSpacesRegex, `${t("validation.invalid.firstName")}`)
      .required(`${t("validation.firstName")}`),
    contact: Yup.string()
      .matches(/^\d{10}$/, `${t("validation.contact.valid")}`)
      .required(`${t("validation.contact.valid")}`),
    // File validation schema
    file: Yup.array()
      .min(1, `${t("validation.files.min")}`)
      .required(`${t("validation.files.required")}`),
  });

  // Fetch cancer types on component mount
  useEffect(() => {
    const fetchCancerTypes = async () => {
      try {
        const data = await fetchWrapper(adminApiRoutes.getCancerType);
        setCancerTypes(data?.data || []); // Handle undefined data
      } catch (error) {
        toast.error(error || `${responseT("error.catchError")}`);
      }
    };
    fetchCancerTypes();
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles[0]?.size > imageMaxSize * 1024 * 1024) {
      toast.error(responseT("error.fileSizeExceeds", { imageMaxSize }));
      return;
    }

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      if (!fileType.includes(droppedFiles[0].type.split("/")[1])) {
        toast.error(responseT("error.formatNotSupported"));
        return;
      }
      personalInfoFormik.setFieldValue("file", droppedFiles);
      setFiles((prevFiles) => [...droppedFiles]);
      e.dataTransfer.clearData();
    }
  };
  const handleFileChange = (e) => {
    if (lookupFields) {
      return;
    }
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles[0]?.size > imageMaxSize * 1024 * 1024) {
      toast.error(responseT("error.fileSizeExceeds", { imageMaxSize }));
      return;
    }
    personalInfoFormik.setFieldValue("file", selectedFiles); // Update Formik state
    setFiles((prevFiles) => [...selectedFiles]);
  };
  const goToReport = pathname.includes(adminRoutes.dashboard)
    ? adminRoutes.reports
    : adminRoutes.dashboard;

  const createReport = async (values) => {
    const { cancerId, specimenId, ...filterValues } = values;
    //check the imageMaxSize of image/pdf
    if (files[0]?.size > imageMaxSize * 1024 * 1024) {
      toast.error(responseT("error.fileSizeExceeds", { imageMaxSize }));
      return;
    }

    try {
      let formData = new FormData();
      formData.append("contact", filterValues.contact);
      formData.append("date_of_birth", filterValues.date_of_birth);
      formData.append("email", filterValues.email);
      formData.append("file", files[0]);
      formData.append("first_name", filterValues.first_name);
      formData.append("gender", filterValues.gender);
      formData.append("last_name", filterValues.last_name);
      filterValues.middle_name &&
        formData.append("middle_name", filterValues.middle_name);
      formData.append("push_notification", pushNotification);
      formData.append("cancer_id", cancerId);
      if (loadingSave) {
        setLoadingNotify(true);
      } else {
        setLoading(true);
      }
      await fetch(`${API_BASE_URL}${adminApiRoutes.createReport}`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${getCookieInClient(localstorageKeys.token)}`,
          "device-token": deviceToken || "",
          "Accept-Language": locale,
        },
      })
        .then(async (res) => {
          const data = await res.json();
          if (data.status >= 400 || data?.errors?.length > 0) {
            toast.error(data.message || data.errors[0].message);
            return;
          }
          toast.success(`${responseT("success.reportUpload")}`);
          router.push(goToReport);
          setShowUploadReportModal((prev) => !prev);
        })
        .catch((err) => {
          toast.error(err);
        });
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    } finally {
      setLoading(false);
      setLoadingSave(false);
      setLoadingNotify(false);
    }
  };

  const updateUserDetails =async(payload) =>{
    try {
      const response = await fetchWrapper(
        `${adminApiRoutes.userUpdate}/${userData.user_id}`,
        {
          method: "PUT",
          body: JSON.stringify(getValidPayload(payload)),
        }
      );
      if (response.errors || !response.ok) {
        toast.error(response.errors[0]?.message ?? responseT('error.catchError'));
        setLoading(false)
        setLoadingNotify(false)
        return;
      }
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    }
  }

  const updateCancerType = async(payload) =>{
    try {
      const response = await fetchWrapper(
        `${adminApiRoutes.updateSample}/${specimen.specimenId}`,
        {
          method: "PUT",
          body: JSON.stringify(getValidPayload(payload)),
        }
      );
      if (response.errors || !response.ok) {
        toast.error(response.errors[0]?.message ?? responseT('error.catchError'));
        setLoading(false)
        setLoadingNotify(false)
        return;
      }
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    }
  }
  
  const updateReport = async (values) => {
    
    //check the imageMaxSize of image/pdf
    if (files[0]?.size > imageMaxSize * 1024 * 1024) {
      toast.error(responseT("error.fileSizeExceeds", { imageMaxSize }));
      return;
    }

    const { cancerId,file, email, contact, ...filterValues } = values

    const payload = {
      ...filterValues,
      ...(email !== userData.email && { email }),
      ...(contact !== userData.contact && { contact })
    };

    const cancerTypePayload = {
      ...(cancerId !== userData.cancerId && { cancer_id: cancerId })
    };
    if (loadingSave) {
      setLoadingNotify(true);
    } else {
      setLoading(true);
    }

    await updateCancerType(cancerTypePayload)

    await updateUserDetails(payload)

    try {
      const formdata = new FormData();
      formdata.append("file", files[0]);
      formdata.append("report_type", REPORT_TYPE.onlyReport);
      formdata.append("push_notification", pushNotification);

      const response = await fetch(
        `${API_BASE_URL}${adminApiRoutes.uploadReport}/${reportId}`,
        {
          method: "PUT",
          body: formdata,
          headers: {
            Authorization,
          },
        }
      );
      const data = await response.json();
      if (data.status >= 400 || data.errors) {
        toast.error(data.message || data.errors[0].message);
        return;
      }

      toast.success(data.message);
      setShowUploadReportModal((prev) => !prev);
      router.push(goToReport);
    } catch (error) {
      toast.error(error || `${responseT("error.catchError")}`);
    } finally {
      setLoading(false);
      setLoadingSave(false);
      setLoadingNotify(false);
    }
  };
  // Formik hook for Personal Info form
  const personalInfoFormik = useFormik({
    initialValues: {
      specimenId: specimen ? specimen?.specimenId : "",
    },
    validationSchema:
      lookupFields || disableInputs
        ? validationSchema
        : personalInfoValidationSchema,
    onSubmit: (values) => {
      !specimen?.specimenId && !disableInputs
        ? createReport(values)
        : updateReport(values);
    },
  });

  const handleLookup = async () => {
    setLoadingLookup(true);
    const specimenId = specimen
      ? specimen?.specimenId
      : personalInfoFormik.values.specimenId;
    try {
      // Ensure `Specimen ID` is valid
      if (!specimenId) {
        throw new Error(`${t("validation.lookUp")}`);
      }

      // Await the `fetchWrapper` response
      const response = await fetchWrapper(
        `${adminApiRoutes.reportFilter}/${specimenId}`
      );
      const data = response.data;
      if (response.errors) {
        setLookupFields(false);
        setDisableInputs(false);
        personalInfoFormik.setValues({
          ...personalInfoFormik.values,
          first_name: "",
          middle_name: "",
          last_name: "",
          email: "",
          contact: "",
          gender: "",
          cancerId: "",
          date_of_birth: "",
        });
        toast.error(response.errors[0]?.message);
        return;
      }
      toast.success(response.message);
      setDisableInputs(true);
      // Ensure response exists and set state accordingly
      if (data) {
        setUserData(data)
        // Use Formik's `setValues` to update form fields
        personalInfoFormik.setValues({
          ...personalInfoFormik.values,
          first_name: data?.first_name || "",
          middle_name: data?.middle_name || "",
          last_name: data?.last_name || "",
          email: data?.email || "",
          contact: data?.contact || "",
          gender: data?.gender || "",
          cancerId: data?.cancer_id || "",
          date_of_birth: (data.date_of_birth && dayjs(data.date_of_birth).format("YYYY-MM-DD")) || "",
        });
        setReportId(data?.report_id);
      }
      setLookupFields(false);
    } catch (error) {
      // Optionally, display an error message to the user
      toast.error(error.message || `${responseT("error.catchError")}`);
    } finally {
      setLoadingLookup(false);
    }
  };

  return (
    <div className="text-black fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg max-h-[80vh] md:max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-cente  border-b border-[#F3F3F3] pb-4">
          <h2 className="text-xl text-black font-medium">{t("title")}</h2>
          <button
            onClick={onClose}
            className="text-green-600 hover:bg-green-100 rounded-full p-1"
          >
            <svg
              width="29"
              height="29"
              viewBox="0 0 29 29"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="14.5" cy="14.5" r="14.5" fill="#D8E8D4" />
              <rect
                x="10.2363"
                y="9"
                width="15.0897"
                height="1.67664"
                transform="rotate(45.3023 10.2363 9)"
                fill="#3B8C27"
              />
              <rect
                x="20.9001"
                y="10.2417"
                width="15.0897"
                height="1.67663"
                transform="rotate(135.302 20.9001 10.2417)"
                fill="#3B8C27"
              />
            </svg>
          </button>
        </div>
        {/* Personal Info Form */}
        <form className="space-y-4 mt-4">
          <div
            className={
              specimen?.specimenId
                ? ""
                : `grid grid-cols-1 md:grid-cols-3 gap-4 aaa`
            }
          >
            <div className="col-span-1 md:col-span-2">
              <InputField
                name="specimenId"
                label={t("specimenId")}
                type="text"
                disabled={specimen?.specimenId}
                placeholder={t("specimenIdPlaceholder")}
                value={personalInfoFormik.values.specimenId}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
            </div>
            {!specimen?.specimenId && (
              <div className="flex items-end">
                <SecondaryButton
                  disabled={loading || specimen?.specimenId}
                  type="button"
                  onClick={handleLookup}
                >
                  {loadingLookUp ? (
                    <CircularProgressLoader />
                  ) : (
                    `${t("lookUp")}`
                  )}
                </SecondaryButton>
              </div>
            )}
          </div>
          {/* divider */}
          {personalInfoFormik.touched.specimenId &&
            personalInfoFormik.errors.specimenId && (
              <div className="text-red-500 text-xs font-medium !mt-1">
                {personalInfoFormik.errors.specimenId}
              </div>
            )}
          <div class="border-b border-gray-100 h-3 border-[#b4b2af]"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Select
                name="cancerId"
                label={t("cancerType")}
                disabled={lookupFields}
                options={cancerTypes?.map((item) => {
                  return { label: item.name, value: item.id };
                })}
                value={personalInfoFormik.values.cancerId}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.cancerId &&
                personalInfoFormik.errors.cancerId && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.cancerId}
                  </div>
                )}
            </div>
            <div>
              <InputField
                name="email"
                label={t("email")}
                placeholder={t("email")}
                type="email"
                disabled={lookupFields}
                value={personalInfoFormik.values.email}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.email &&
                personalInfoFormik.errors.email && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.email}
                  </div>
                )}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="block text-sm font-medium text-lightBlack pb-2">
                {t("enterContact")}
              </div>
              <div className="flex gap-2">
                <input
                  name="contact"
                  label={t("enterContact")}
                  placeholder={t("phoneNo")}
                  type="text"
                  disabled={lookupFields}
                  maxLength={10}
                  onInput={(e) => {
                    e.target.value = e.target.value
                      .replace(isValidNumber, "")
                      .slice(0, 10);
                  }}
                  className={`font-medium text-sm border py-[10px] px-3 rounded w-full border-inputBorder text-lightBlack focus:outline-none  ${lookupFields
                      ?
                      "bg-[#efefef] border-[#efefef] text-gray-300 cursor-not-allowed"
                      : "bg-white border-inputBorder cursor-pointer"
                    }`} value={personalInfoFormik.values.contact}
                  onChange={personalInfoFormik.handleChange}
                  onBlur={personalInfoFormik.handleBlur}
                />
              </div>
              {personalInfoFormik.touched.contact &&
                personalInfoFormik.errors.contact && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.contact}
                  </div>
                )}
            </div>
            <div>
              <InputField
                name="first_name"
                label={t("firstName")}
                maxLength={50}
                disabled={lookupFields}
                placeholder={t("firstName")}
                type="text"
                value={personalInfoFormik.values.first_name}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.first_name &&
                personalInfoFormik.errors.first_name && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.first_name}
                  </div>
                )}
            </div>
            <div>
              <InputField
                name="middle_name"
                maxLength={50}
                label={t.rich("middleName", {
                  optional: <span className="text:sm font-light">{t("optional")}</span>,
                })}
                placeholder={t("middleName", { optional: '' })}
                disabled={lookupFields}
                value={personalInfoFormik.values.middle_name}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
                type="text"
              />
              {personalInfoFormik.touched.middle_name &&
                personalInfoFormik.errors.middle_name && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.middle_name}
                  </div>
                )}
            </div>
            <div>
              <InputField
                name="last_name"
                label={t("lastName")}
                placeholder={t("lastName")}
                type="text"
                maxLength={50}
                disabled={lookupFields}
                value={personalInfoFormik.values.last_name}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.last_name &&
                personalInfoFormik.errors.last_name && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.last_name}
                  </div>
                )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Select
                name="gender"
                label={t("selectGender")}
                disabled={lookupFields}
                options={translatedGenderOptions}
                value={personalInfoFormik.values.gender}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.gender &&
                personalInfoFormik.errors.gender && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.gender}
                  </div>
                )}
            </div>
            <div>
              <InputField
                type="date"
                label={t("dob")}
                placeholder={t("dob")}
                name="date_of_birth"
                disabled={lookupFields}
                value={personalInfoFormik.values.date_of_birth}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />

              {personalInfoFormik.touched.date_of_birth &&
                personalInfoFormik.errors.date_of_birth && (
                  <div className="text-red-500 text-xs font-medium mt-1">
                    {personalInfoFormik.errors.date_of_birth}
                  </div>
                )}
            </div>
          </div>

          {/* File Upload Section */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`flex flex-wrap sm:flex-nowrap gap-4 items-center justify-center py-6 bg-[#D8E8D4] rounded-md hover:bg-green-200 px-2`}
          >
            <input
              type="file"
              name="file"
              disabled={lookupFields}
              // multiple
              accept=".pdf,.jpg,.jpeg,.png,.dcm"
              onChange={handleFileChange}
              className="hidden"
              id="fileInput"
            />
            <label
              htmlFor="fileInput"
              className={`cursor-pointer flex gap-5 items-center`}
            >
              <Image
                src="/images/upload-file-icon.svg"
                alt="Logo"
                width={50}
                height={50}
              />
              {files.length > 0 ? (
                <ul className="text-sm text-primary font-semibold">
                  {files.map((file, index) => (
                    <li key={`file-${index}`} className="truncate">
                      {file.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-primary leading-5">
                  <p className="font-medium">{t("fileUploadPrompt")}</p>
                  <p className="font-small text-xs">
                    {" "}
                    {patientT("patientModule.fileSupported")}
                  </p>
                </div>
              )}
            </label>
          </div>
          {files.length == 0 && (
            <div className="text-red-500 text-xs font-medium !mt-1">
              *
              {patientT("patientModule.fileMaxSize", {
                imageSize: imageMaxSize,
              })}
            </div>
          )}
          {/* Buttons */}
          <div className="w-full flex justify-end gap-5 mt-6 pt-3 flex-wrap sm:flex-nowrap">
            <button
              name="save"
              disabled={lookupFields || loadingNotify || loading}
              onClick={(e) => {
                e.preventDefault();
                setPushNotification(false);
                personalInfoFormik.handleSubmit();
              }}
              className={`bg-primary text-white font-semibold px-3 py-3 rounded-md hover:bg-darkGreen w-full sm:w-[160px] border-2 border-primary hover:border-darkGreen ${lookupFields || loadingNotify || loading
                  ? "opacity-50 cursor-not-allowed"
                  : ""
                }`}
            >
              {loading ? <CircularProgressLoader /> : t("save")}
            </button>
            <button
              name="saveNotify"
              disabled={lookupFields || loadingSave || loading}
              onClick={(e) => {
                e.preventDefault();
                if (Object.keys(personalInfoFormik.errors).length === 0) {
                  setLoadingSave(true);
                }
                setPushNotification(true);
                personalInfoFormik.handleSubmit();
              }}
              className={`bg-white text-primary font-semibold px-3 py-3 rounded-md hover:bg-darkGreen hover:text-white w-full sm:w-[160px] border-2 border-primary hover:border-darkGreen ${lookupFields || loadingSave || loading
                  ? "opacity-50 cursor-not-allowed"
                  : ""
                }`}
            >
              {loadingNotify ? (
                <CircularProgressLoader color="green" />
              ) : (
                t("saveAndNotify")
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

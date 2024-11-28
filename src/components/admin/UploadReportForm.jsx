"use client";
import React, { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import TertiaryButton from "@/ui/buttons/TertiaryButton";
import Select from "@/ui/form/Select";
import Image from "next/image";
import { gender, REPORT_TYPE } from "@/utils/constants";
import { useFormik } from "formik";
import * as Yup from "yup";
import fetchWrapper from "@/api/fetchWrapper";
import { adminApiRoutes } from "@/api/apiRoutes";
import { adminRoutes } from "@/utils/routes";
import { toast } from "react-toastify";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { fileToBase64 } from "@/utils/functions/convertFileToBase64";
// Validation schema for Personal Info Form
const personalInfoValidationSchema = Yup.object({
  specimenId: Yup.string().required("Specimen ID is required"),
  first_name: Yup.string().required("First name is required"),
  last_name: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  gender: Yup.string().required("Gender is required"),
  cancerId: Yup.string().required("Cancer Type is required"),
  date_of_birth: Yup.date().max(new Date(), 'Please select valid date').required("Date of birth is required"),
  contact: Yup.string()
    .matches(/^\d{10}$/, "Enter valid Phone No.")
    .required("Phone No. is requried"),
  // File validation schema
  "Files": Yup.array()
    .min(1, "At least one file is required")
    .required("Files are required"),
});

export default function UploadTestReportForm({ onClose, specimen }) {
  const [files, setFiles] = useState([]);
  const [cancerTypes, setCancerTypes] = useState([]);
  const [reportId, setReportId] = useState('');
  const [lookupFields, setLookupFields] = useState(true);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

  const Authorization = `Bearer ${getCookieInClient("auth_token")}`

  // Fetch cancer types on component mount
  useEffect(() => {
    const fetchCancerTypes = async () => {
      try {
        const data = await fetchWrapper(adminApiRoutes.getCancerType);
        setCancerTypes(data?.data || []); // Handle undefined data
      } catch (error) {
        console.error("Error fetching cancer types:", error);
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

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles((prevFiles) => [...droppedFiles]);
      e.dataTransfer.clearData();
    }
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    personalInfoFormik.setFieldValue("Files", selectedFiles);  // Update Formik state
    setFiles((prevFiles) => [...selectedFiles]);
  };

  const createReport = async (values) => {
      
      const { cancerId, specimenId, ...filterValues } = values
      //convert pdf to base64
      const base64Files = await Promise.all(files.map(fileToBase64));
      const payload = { ...{ report_type: REPORT_TYPE.userAndReport, cancer_id: cancerId, file: base64Files[0]}, ...filterValues }
    try {
      const response = await fetch(
        `${API_BASE_URL}${adminApiRoutes.createReport}`,
        {
          method: "POST",
          body: JSON.stringify(payload),
          headers: {
            "Content-Type": "application/json",
            Authorization,
          },
        }
      )
    } catch (error) {
      console.error(error)
    }
  }

  const updateReport = async (values) => {
    try {
      const formdata = new FormData();
      formdata.append("file", fileToBase64(files[0]));
      formdata.append('report_type', REPORT_TYPE.onlyReport)
      const response = await fetch(
        `${API_BASE_URL}${adminApiRoutes.uploadReport}/${reportId}`,
        {
          method: "PUT",
          body: formdata,
          headers: {
            Authorization,
          },
        }
      )
    }
    catch (error) {
      console.error(error)
    }
  }
  // Formik hook for Personal Info form
  const personalInfoFormik = useFormik({
    initialValues: {
      specimenId: specimen ? specimen?.specimenId : "",
    },
    validationSchema: personalInfoValidationSchema,
    onSubmit: (values) => {
      !specimen?.specimenId ? createReport(values) : updateReport(values)
    },
  });

  const handleLookup = async () => {
    const specimenId = specimen ? specimen?.specimenId : personalInfoFormik.values.specimenId;
    try {
      // Ensure `Specimen ID` is valid
      if (!specimenId) {
        throw new Error("Specimen ID is required for lookup.");
      }

      // Await the `fetchWrapper` response
      const response = await fetchWrapper(`${adminApiRoutes.reportFilter}/${specimenId}`);
      const data = response.data
      if (response.errors) {
        setLookupFields(false);
        toast.error(response.errors[0]?.message);
        return;
      }
      toast.success(response.message);
      // Ensure response exists and set state accordingly
      if (data) {
        const userInfo = data?.user?.users_info

        // Use Formik's `setValues` to update form fields
        personalInfoFormik.setValues({
          ...personalInfoFormik.values,
          first_name: userInfo?.first_name || "",
          middle_name: userInfo?.middle_name || "",
          last_name: userInfo?.last_name || "",
          email: data?.user?.email || "",
          contact: data?.user?.contact || "",
          gender: userInfo?.gender || "",
          cancerId: data?.sample?.cancerId || "",
          date_of_birth: data?.date_of_birth || "",
        });
        setReportId(data?.reportId)
      }
      setLookupFields(false);
      // toast.success("Flahy User details fetched successfully");
    } catch (error) {
      // Optionally, display an error message to the user
      toast.error(error.message || "Unable to fetch Flahy User details");
    }
  };

  return (
    <div className='text-black fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg'>
        {/* Header */}
        <div className='flex justify-between items-center border-b pb-4'>
          <h2 className='text-xl font-semibold'>Upload Test Report</h2>
          <button
            onClick={onClose}
            className='text-green-600 hover:bg-green-100 rounded-full p-1'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='currentColor'
              className='w-6 h-6'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
        </div>

        {/* Personal Info Form */}
        <form onSubmit={personalInfoFormik.handleSubmit} className='space-y-4 mt-4'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div className='col-span-2'>
              <InputField
                name='specimenId'
                label='Specimen ID'
                type='text'
                placeholder='Specimen ID/Report ID'
                value={personalInfoFormik.values.specimenId}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.specimenId && personalInfoFormik.errors.specimenId && (
                <div className="text-red-500 text-sm">
                  {personalInfoFormik.errors.specimenId}
                </div>
              )}
            </div>
            <div className='px-4 py-2 md:mt-3'>
              <SecondaryButton type="button" onClick={handleLookup}>Look up</SecondaryButton>
            </div>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <Select
                name="cancerId"
                label="Cancer Type"
                disabled={lookupFields}
                options={cancerTypes?.map((item) => { return { label: item.name, value: item.id } })}
                value={personalInfoFormik.values.cancerId}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.cancerId && personalInfoFormik.errors.cancerId && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.cancerId}</div>
              )}
            </div>
            <div>

              <InputField
                name='email'
                label='Email'
                placeholder='Email'
                type='email'
                disabled={lookupFields}
                value={personalInfoFormik.values.email}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.email && personalInfoFormik.errors.email && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.email}</div>
              )}
            </div>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <div
                className='block text-sm font-medium'>
                Phone No.
              </div>
              <div className='flex gap-2'>
                {/* <div className="w-[35px]">
                  <Select
                    label=''
                    options={phoneCodes}
                  />
                </div> */}
                <input

                  name="contact"
                  label="Enter Contact"
                  type='text'
                  placeholder='Phone No.'
                  disabled={lookupFields}
                  className='flex-grow border rounded-r-md px-2 py-2 focus:outline-none'
                  value={personalInfoFormik.values.contact}
                  onChange={personalInfoFormik.handleChange}
                  onBlur={personalInfoFormik.handleBlur}
                />
              </div>
              {personalInfoFormik.touched.contact && personalInfoFormik.errors.contact && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.contact}</div>
              )}
            </div>
            <div>
              <InputField
                name="first_name"
                label='First Name'
                placeholder='First Name'
                type='text'
                disabled={lookupFields}
                value={personalInfoFormik.values.first_name}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.first_name && personalInfoFormik.errors.first_name && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.first_name}</div>
              )}
            </div>
            <div>
              <InputField
                name='middle_name'
                label='Middle Name'
                placeholder='Middle Name'
                value={personalInfoFormik.values.middle_name}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
                disabled={lookupFields}
                type='text'
              />
            </div>
            <div>
              <InputField
                name='last_name'
                label='Last Name'
                placeholder='Last Name'
                disabled={lookupFields}
                type='text'
                value={personalInfoFormik.values.last_name}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.last_name && personalInfoFormik.errors.last_name && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.last_name}</div>
              )}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

            <div>
              <Select
                name="gender"
                label="Select Gender"
                disabled={lookupFields}
                options={gender}
                value={personalInfoFormik.values.gender}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.gender && personalInfoFormik.errors.gender && (
                <div className="text-red-500 text-sm">{personalInfoFormik.errors.gender}</div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium">DOB</label>
              <input
                type="date"
                name="date_of_birth"
                disabled={lookupFields}
                value={personalInfoFormik.values.date_of_birth}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
                className="w-full border rounded-md px-3 py-2"
              />
              {personalInfoFormik.touched.date_of_birth && personalInfoFormik.errors.date_of_birth && (
                <div className="text-red-500 text-sm">{personalInfoFormik.errors.date_of_birth}</div>
              )}
            </div>
          </div>

          {/* Commercial Partner Fields */}
          {/* <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <InputField
                name='partner'
                label='Commercial Partner'
                placeholder='Commercial Partner'
                type='text'
                disabled={lookupFields}
                value={personalInfoFormik.values.partner}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.partner && personalInfoFormik.errors.partner && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.partner}</div>
              )}
            </div>
            <div>
              <InputField
                name='Commercial Partner Email'
                type='email'
                value={personalInfoFormik.values["Commercial Partner Email"]}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched["Commercial Partner Email"] && personalInfoFormik.errors["Commercial Partner Email"] && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors["Commercial Partner Email"]}</div>
              )}
            </div>
          </div> */}

          {/* File Upload Section */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center h-28 border-2 border-dashed border-green-500 bg-green-100 rounded-md cursor-pointer hover:bg-green-200"
          >
            <input
              type="file"
              // multiple
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              id="fileInput"
            />
            <label htmlFor="fileInput" className="flex flex-col items-center cursor-pointer">
              <Image
                src='/images/upload-file-icon.svg'
                alt='Logo'
                width={50}
                height={50}
              />
              {files.length > 0 ? (
                <ul className="mt-4 text-sm text-gray-700">
                  {files.map((file, index) => (
                    <li key={`file-${index}`} className="truncate">
                      {file.name}
                    </li>
                  ))}
                </ul>
              ) :

                <p className="text-green-700 mt-1">Drop your files here or browse</p>
              }
            </label>
          </div>
          {personalInfoFormik.touched.Files && personalInfoFormik.errors.Files && (
            <div className="text-red-500 text-sm">{personalInfoFormik.errors.Files}</div>
          )}

          {/* Buttons */}
          <div className='w-full flex justify-end space-x-4 mt-6'>
            <PrimaryButton disabled={lookupFields} type="submit" className='w-[120px]'>Save</PrimaryButton>
            <TertiaryButton disabled={lookupFields} type="submit" className='w-[140px]'>Save & Notify</TertiaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}
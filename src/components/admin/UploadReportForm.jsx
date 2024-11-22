"use client";
import React, { useEffect, useState } from "react";
import InputField from "@/ui/form/InputField";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import TertiaryButton from "@/ui/buttons/TertiaryButton";
import Select from "@/ui/form/Select";
import Image from "next/image";
import { phoneCodes } from "@/utils/constants";
import { useFormik } from "formik";
import * as Yup from "yup";
import fetchWrapper from "@/api/fetchWrapper";
// Validation schema for Personal Info Form
const personalInfoValidationSchema = Yup.object({
  "Specimen ID": Yup.string().required("Specimen ID is required"),
  "First Name": Yup.string().required("First name is required"),
  "Last Name": Yup.string().required("Last name is required"),
  "Email": Yup.string().email("Invalid email address").required("Email is required"),
  "Gender": Yup.string().required("Gender is required"),
  "cancerType": Yup.string().required("Cancer Type is required"),
  "DOB": Yup.date().required("Date of birth is required"),
  "contact": Yup.string()
    .matches(/^\d{10}$/, "Enter valid Phone No.")
    .required("Phone No. is requried"),
  "Commercial Partner": Yup.string().required("Commercial Partner is required"),
  "Commercial Partner Email": Yup.string().email("Invalid email").required("Commercial Partner Email is required"),
  // File validation schema
  "Files": Yup.array()
    .min(1, "At least one file is required")
    .required("Files are required"),
});

export default function UploadTestReportForm({ onClose, specimen }) {
  const [files, setFiles] = useState([]);

  const [cancerTypes, setCancerTypes] = useState([]);
  console.log('cancerTypes', cancerTypes?.map((item) => { return { label: item.name, name: item.id } }))

  // Fetch cancer types on component mount
  useEffect(() => {
    const fetchCancerTypes = async () => {
      try {
        const data = await fetchWrapper(`/api/user/get-cancer-types`);
        setCancerTypes(data?.data || []); // Handle undefined `data`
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
      setFiles((prevFiles) => [...prevFiles, ...droppedFiles]);
      e.dataTransfer.clearData();
    }
  };

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    personalInfoFormik.setFieldValue("Files", selectedFiles);  // Update Formik state
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
  };
  console.log('specimen===>', specimen)

  const uploadFile = async (values) => {
    const formdata = new FormData();
    const formData = formdata.append("file", values[0], 'hello.pdf');
    console.log('formData', values[0])
    try {
      const data = await fetchWrapper(`/api/admin/upload-report-file/${specimen?.reportId}`, {
        method: "POST",
        body: JSON.stringify(formData)
      });
      setCancerTypes(data?.data || []); // Handle undefined `data`
    } catch (error) {
      console.error("Error fetching cancer types:", error);
    }
  }
  // Formik hook for Personal Info form
  const personalInfoFormik = useFormik({
    initialValues: {
      "Specimen ID": specimen ? specimen?.specimenId : "",
      "First Name": specimen ? specimen?.user?.first_name : "",
      "Middle Name": specimen ? (specimen?.user?.middle_name ?? "") : "",
      "Last Name": specimen ? specimen?.user?.last_name : "",
      "contact": specimen ? specimen?.user?.contact : "",
      "Email": specimen ? specimen?.user?.email : "",
      "Gender": specimen ? specimen?.user?.gender : "",
      "cancerType": specimen ? specimen?.cancerId : "",
      "DOB": specimen ? specimen?.user?.date_of_birth : "",
      "Commercial Partner": specimen ? specimen?.partner : "",
      "Commercial Partner Email": specimen ? specimen?.email : "",
      "Files": [],
    },
    validationSchema: personalInfoValidationSchema,
    onSubmit: async (values) => {
      console.log('values', values.Files)
      uploadFile(values.Files)
    },
  });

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
                name='Specimen ID'
                type='text'
                placeholder='Specimen ID/Report ID'
                value={personalInfoFormik.values["Specimen ID"]}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched["Specimen ID"] && personalInfoFormik.errors["Specimen ID"] && (
                <div className="text-red-500 text-sm">
                  {personalInfoFormik.errors["Specimen ID"]}
                </div>
              )}
            </div>
            <div className='px-4 py-2 md:mt-3'>
              <SecondaryButton type="button">Look up</SecondaryButton>
            </div>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <Select
                name="cancerType"
                label="Cancer Type"
                options={cancerTypes?.map((item) => { return { label: item.name, name: item.id } })}
                value={personalInfoFormik.values.cancerType}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.cancerType && personalInfoFormik.errors.cancerType && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.cancerType}</div>
              )}
            </div>
            <div>

              <InputField
                name='Email'
                type='email'
                value={personalInfoFormik.values.Email}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.Email && personalInfoFormik.errors.Email && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors.Email}</div>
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
                <input name="contact"
                  type='text'
                  placeholder='Phone No.'
                  className='flex-grow border rounded-r-md px-2 py-2 focus:outline-none'
                  value={personalInfoFormik.values["contact"]}
                  onChange={personalInfoFormik.handleChange}
                  onBlur={personalInfoFormik.handleBlur}
                />
              </div>
              {personalInfoFormik.touched["contact"] && personalInfoFormik.errors["contact"] && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors["contact"]}</div>
              )}
            </div>
            <div>
              <InputField
                name='First Name'
                type='text'
                value={personalInfoFormik.values["First Name"]}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched["First Name"] && personalInfoFormik.errors["First Name"] && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors["First Name"]}</div>
              )}
            </div>
            <div>
              <InputField
                name='Middle Name'
                type='text'
              />
            </div>
            <div>
              <InputField
                name='Last Name'
                type='text'
                value={personalInfoFormik.values["Last Name"]}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched["Last Name"] && personalInfoFormik.errors["Last Name"] && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors["Last Name"]}</div>
              )}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

            <div>
              <Select
                name="Gender"
                label="Select Gender"
                options={[{ label: 'Male', value: 'male' }, { label: 'Female', value: 'female' }, { label: 'Other', value: 'other' },]}
                value={personalInfoFormik.values.Gender}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched.Gender && personalInfoFormik.errors.Gender && (
                <div className="text-red-500 text-sm">{personalInfoFormik.errors.Gender}</div>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium">DOB</label>
              <input
                type="date"
                name="DOB"
                value={personalInfoFormik.values.DOB}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
                className="w-full border rounded-md px-3 py-2"
              />
              {personalInfoFormik.touched.DOB && personalInfoFormik.errors.DOB && (
                <div className="text-red-500 text-sm">{personalInfoFormik.errors.DOB}</div>
              )}
            </div>
          </div>

          {/* Commercial Partner Fields */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <InputField
                name='Commercial Partner'
                type='text'
                value={personalInfoFormik.values["Commercial Partner"]}
                onChange={personalInfoFormik.handleChange}
                onBlur={personalInfoFormik.handleBlur}
              />
              {personalInfoFormik.touched["Commercial Partner"] && personalInfoFormik.errors["Commercial Partner"] && (
                <div className='text-red-500 text-sm'>{personalInfoFormik.errors["Commercial Partner"]}</div>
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
          </div>

          {/* File Upload Section */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center h-28 border-2 border-dashed border-green-500 bg-green-100 rounded-md cursor-pointer hover:bg-green-200"
          >
            <input
              type="file"
              // multiple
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
              <p className="text-green-700 mt-1">Drop your files here or browse</p>
            </label>
          </div>
          {personalInfoFormik.touched.Files && personalInfoFormik.errors.Files && (
            <div className="text-red-500 text-sm">{personalInfoFormik.errors.Files}</div>
          )}
          {files.length > 0 && (
            <ul className="mt-4 text-sm text-gray-700">
              {files.map((file, index) => (
                <li key={index} className="truncate">
                  {file.name}
                </li>
              ))}
            </ul>
          )}

          {/* Buttons */}
          <div className='w-full flex justify-end space-x-4 mt-6'>
            <PrimaryButton type="submit" className='w-[120px]'>Save</PrimaryButton>
            <TertiaryButton type="submit" className='w-[140px]'>Save & Notify</TertiaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}

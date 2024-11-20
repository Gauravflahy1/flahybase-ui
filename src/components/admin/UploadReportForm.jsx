"use client";
import React, { useState } from "react";
import InputField from "@/ui/form/InputField";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import TertiaryButton from "@/ui/buttons/TertiaryButton";
import Select from "@/ui/form/Select";
import Image from "next/image";
import { phone_codes } from "@/utils/constants";
import { useFormik } from "formik";
import * as Yup from "yup";
export default function UploadTestReportForm({ onClose }) {
  // Todo

  // const validationSchema = Yup.object({
  //   specimenId: Yup.string().required("Specimen ID is required"),
  //   phone: Yup.string()
  //     .matches(/^\d{10}$/, "Phone number must be 10 digits")
  //     .required("Phone number is required"),
  //   firstName: Yup.string().required("First name is required"),
  //   lastName: Yup.string().required("Last name is required"),
  //   email: Yup.string()
  //     .email("Invalid email address")
  //     .required("Email is required"),
  //   dob: Yup.date().required("Date of Birth is required"),
  //   gender: Yup.string().required("Gender is required"),
  //   commercialPartner: Yup.string().required("Commercial Partner is required"),
  //   commercialPartnerEmail: Yup.string()
  //     .email("Invalid email address")
  //     .required("Commercial Partner Email is required"),
  // });

  // const formik = useFormik({
  //   initialValues: {
  //     specimenId: "",
  //     phone: "",
  //     firstName: "",
  //     middleName: "",
  //     lastName: "",
  //     email: "",
  //     gender: "",
  //     dob: "",
  //     commercialPartner: "",
  //     commercialPartnerEmail: "",
  //     reportFiles: null,
  //   },
  //   validationSchema,
  //   onSubmit: (values) => {
  //     return values
  //   },
  // });

  const [files, setFiles] = useState([]);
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
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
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
        {/* Form */}
        <form className='space-y-4 mt-4'>
          {/* Specimen ID and Lookup Button */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
            <div className='col-span-2'>
              <InputField
                name='Specimen ID'
                type='text'
                placeholder='Specimen ID/Report ID'
              />
            </div>
            <div className='px-4 py-2 md:mt-3'>
              <SecondaryButton>Look up</SecondaryButton>
            </div>
          </div>
          {/* Name and Phone Fields */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <div
                className='block text-sm font-medium'>
                Phone No.
              </div>
              <div className='flex gap-2'>
                <div className="w-[35px]">
                <Select
                  label=''
                  options={phone_codes}
                />
                </div>
                <input
                  type='text'
                  placeholder='Phone No.'
                  className='flex-grow border rounded-r-md px-2 py-2 focus:outline-none'
                />
              </div>
            </div>
            <InputField
              name='First Name'
              type='text'
            />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <InputField
              name='Middle Name'
              type='text'
            />
            <InputField
              name='Last Name'
              type='text'
            />
          </div>

          {/* Email, Gender, DOB */}
          <div className='grid grid-cols-1 gap-4'>
            <InputField
              name='Email'
              type='email'
            />
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <Select
                label='Select Gender'
                options={["Male", "Female", "Other"]}
              />
            </div>
            <div>
              <label className='block text-sm font-medium'>DOB</label>
              <input
                type='date'
                className='w-full border rounded-md px-3 py-2'
              />
            </div>
          </div>

          {/* Commercial Partner Fields */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <InputField
              name='Commercial Partner'
              type='text'
            />
            <InputField
              name='Commercial Partner Email'
              type='email'
            />
          </div>


          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-green-500 bg-green-100 rounded-md cursor-pointer hover:bg-green-200"
          >
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              id="fileInput"
            />
            <label htmlFor="fileInput" className="flex flex-col items-center">
              <Image
                src='/images/upload-file-icon.svg'
                alt='Logo'
                width={50}
                height={50}
              />
              <p className="text-green-700 mt-2">Drop your files here or browse</p>
            </label>
          </div>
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
            <PrimaryButton className='w-[120px]'>Save</PrimaryButton>
            <TertiaryButton className='w-[140px]'>Save & Notify</TertiaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}


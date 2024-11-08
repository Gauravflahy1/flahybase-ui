"use client";
import React from "react";
import InputField from "@/ui/form/InputField";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import SecondaryButton from "@/ui/buttons/SecondaryButton";
import TertiaryButton from "@/ui/buttons/TertiaryButton";

export default function UploadTestReportForm({ onClose }) {
  return (
    <div className='fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center p-4'>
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
              />
            </div>
            <div className='px-4 py-2 md:mt-3'>
              <SecondaryButton>Look up</SecondaryButton>
            </div>
          </div>

          {/* Name and Phone Fields */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium'>Phone No.</label>
              <div className='flex'>
                <select className='border rounded-l-md px-3 py-2'>
                  <option>+01</option>
                  <option>+91</option>
                  <option>+44</option>
                </select>
                <input
                  type='text'
                  placeholder='Phone No.'
                  className='flex-grow border rounded-r-md px-3 py-2 focus:outline-none'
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
              <label className='block text-sm font-medium'>Gender</label>
              <select className='w-full border rounded-md px-3 py-2'>
                <option>Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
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

          {/* File Upload */}
          <div className='border border-dashed border-green-500 bg-green-100 text-green-700 text-center rounded-md p-4'>
            <p className='font-medium'>Drop your files here or browse</p>
          </div>

          {/* Buttons */}
          <div className='flex justify-end space-x-4'>
            <div className='w-[100px]'>
              <PrimaryButton>Save</PrimaryButton>
            </div>
            <div className='w-[160px]'>
              <TertiaryButton>Save & Notify</TertiaryButton>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
